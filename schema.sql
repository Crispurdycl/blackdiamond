-- Schema MVP Comercial Multi-Tenant "Black Diamond"
-- Nivel de Producción: Alto
-- Requiere extensión "uuid-ossp"

create extension if not exists "uuid-ossp";

-- Drop tables for a clean slate during development
drop table if exists public.booking_events cascade;
drop table if exists public.bookings cascade;
drop table if exists public.schedule_exceptions cascade;
drop table if exists public.barber_schedules cascade;
drop table if exists public.business_hours cascade;
drop table if exists public.barbers cascade;
drop table if exists public.services cascade;
drop table if exists public.customers cascade;
drop table if exists public.tenants cascade;

-- ==========================================
-- 1. TENANTS (Inquilinos/Barberías)
-- ==========================================
create table public.tenants (
    id uuid default uuid_generate_v4() primary key,
    name text not null,
    slug text not null unique,
    timezone text not null default 'America/Santiago',
    is_active boolean not null default true,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    deleted_at timestamptz
);

-- ==========================================
-- 2. CUSTOMERS (Clientes)
-- ==========================================
create table public.customers (
    id uuid default uuid_generate_v4() primary key,
    tenant_id uuid not null references public.tenants(id) on delete cascade,
    name text not null,
    email text,
    phone text,
    score integer not null default 100, -- Baja con no-shows
    is_blocked boolean not null default false,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    deleted_at timestamptz
);
create index idx_customers_tenant on public.customers(tenant_id);
create index idx_customers_email on public.customers(tenant_id, email) where deleted_at is null;
create index idx_customers_phone on public.customers(tenant_id, phone) where deleted_at is null;

-- ==========================================
-- 3. SERVICES (Servicios)
-- ==========================================
create table public.services (
    id uuid default uuid_generate_v4() primary key,
    tenant_id uuid not null references public.tenants(id) on delete cascade,
    name text not null,
    description text,
    price integer not null,
    duration_minutes integer not null default 30,
    buffer_minutes integer not null default 0,
    is_active boolean not null default true,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    deleted_at timestamptz
);
create index idx_services_tenant on public.services(tenant_id);

-- ==========================================
-- 4. BARBERS (Barberos)
-- ==========================================
create table public.barbers (
    id uuid default uuid_generate_v4() primary key,
    tenant_id uuid not null references public.tenants(id) on delete cascade,
    name text not null,
    specialty text,
    avatar_url text,
    is_active boolean not null default true,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    deleted_at timestamptz
);
create index idx_barbers_tenant on public.barbers(tenant_id);

-- ==========================================
-- 5. BUSINESS HOURS (Horarios Locales)
-- ==========================================
create table public.business_hours (
    id uuid default uuid_generate_v4() primary key,
    tenant_id uuid not null references public.tenants(id) on delete cascade,
    day_of_week integer not null check (day_of_week between 0 and 6), -- 0=Domingo, 6=Sabado
    open_time time not null,
    close_time time not null,
    is_closed boolean not null default false,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    unique(tenant_id, day_of_week)
);

-- ==========================================
-- 6. BARBER SCHEDULES (Horarios Barberos)
-- ==========================================
create table public.barber_schedules (
    id uuid default uuid_generate_v4() primary key,
    tenant_id uuid not null references public.tenants(id) on delete cascade,
    barber_id uuid not null references public.barbers(id) on delete cascade,
    day_of_week integer not null check (day_of_week between 0 and 6),
    start_time time not null,
    end_time time not null,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);
create index idx_barber_schedules_lookup on public.barber_schedules(tenant_id, barber_id, day_of_week);

-- ==========================================
-- 7. SCHEDULE EXCEPTIONS (Feriados/Permisos)
-- ==========================================
create table public.schedule_exceptions (
    id uuid default uuid_generate_v4() primary key,
    tenant_id uuid not null references public.tenants(id) on delete cascade,
    barber_id uuid references public.barbers(id) on delete cascade, -- Si es nulo, es feriado del local
    start_time timestamptz not null,
    end_time timestamptz not null,
    reason text,
    created_at timestamptz not null default now()
);
create index idx_exceptions_time on public.schedule_exceptions(tenant_id, start_time, end_time);

-- ==========================================
-- 8. BOOKINGS (Reservas)
-- ==========================================
create table public.bookings (
    id uuid default uuid_generate_v4() primary key,
    tenant_id uuid not null references public.tenants(id) on delete cascade,
    customer_id uuid not null references public.customers(id) on delete restrict,
    barber_id uuid not null references public.barbers(id) on delete restrict,
    service_id uuid not null references public.services(id) on delete restrict,
    
    start_time timestamptz not null,
    end_time timestamptz not null,
    
    total_price integer not null,
    status text not null check (status in ('draft', 'pending', 'confirmed', 'completed', 'cancelled', 'no_show')),
    
    -- Para expiracion automatica de draft locks
    expires_at timestamptz,
    
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    deleted_at timestamptz,

    constraint check_dates check (end_time > start_time)
);
-- Índices vitales para el algoritmo de disponibilidad y queries comunes
create index idx_bookings_tenant on public.bookings(tenant_id);
create index idx_bookings_availability on public.bookings(barber_id, start_time, end_time) 
    where status not in ('cancelled') and deleted_at is null;
create index idx_bookings_draft_cleanup on public.bookings(status, expires_at) 
    where status = 'draft';

-- ==========================================
-- 9. BOOKING EVENTS (Auditoría/Historial)
-- ==========================================
create table public.booking_events (
    id uuid default uuid_generate_v4() primary key,
    tenant_id uuid not null references public.tenants(id) on delete cascade,
    booking_id uuid not null references public.bookings(id) on delete cascade,
    status text not null check (status in ('draft', 'pending', 'confirmed', 'completed', 'cancelled', 'no_show')),
    notes text,
    created_by uuid, -- UID del usuario de auth o null si es publico
    created_at timestamptz not null default now()
);
create index idx_booking_events_lookup on public.booking_events(booking_id);


-- ==========================================
-- INSERCIÓN DE DATOS INICIALES (SEED PARA MVP)
-- ==========================================
insert into public.tenants (id, name, slug) values 
('00000000-0000-0000-0000-000000000001', 'Black Diamond Barbería', 'black-diamond');

insert into public.business_hours (tenant_id, day_of_week, open_time, close_time) values
('00000000-0000-0000-0000-000000000001', 1, '09:00', '20:00'), -- Lunes
('00000000-0000-0000-0000-000000000001', 2, '09:00', '20:00'), -- Martes
('00000000-0000-0000-0000-000000000001', 3, '09:00', '20:00'), -- Miércoles
('00000000-0000-0000-0000-000000000001', 4, '09:00', '20:00'), -- Jueves
('00000000-0000-0000-0000-000000000001', 5, '09:00', '21:00'), -- Viernes
('00000000-0000-0000-0000-000000000001', 6, '10:00', '18:00'); -- Sábado

insert into public.barbers (id, tenant_id, name, specialty) values 
('b1111111-1111-1111-1111-111111111111', '00000000-0000-0000-0000-000000000001', 'Kike Leal', 'Classic Cuts & Fades'),
('b2222222-2222-2222-2222-222222222222', '00000000-0000-0000-0000-000000000001', 'Tony Barber', 'VIP Full Experience');

insert into public.services (id, tenant_id, name, price, duration_minutes, buffer_minutes) values 
('c1111111-1111-1111-1111-111111111111', '00000000-0000-0000-0000-000000000001', 'Corte de Cabello Premium', 10000, 30, 5),
('c2222222-2222-2222-2222-222222222222', '00000000-0000-0000-0000-000000000001', 'Perfilado de Barba Imperial', 5000, 20, 5),
('c3333333-3333-3333-3333-333333333333', '00000000-0000-0000-0000-000000000001', 'Experiencia VIP', 25000, 60, 10);

-- Horarios de prueba para Kike (L-V)
insert into public.barber_schedules (tenant_id, barber_id, day_of_week, start_time, end_time) values 
('00000000-0000-0000-0000-000000000001', 'b1111111-1111-1111-1111-111111111111', 1, '10:00', '18:00'),
('00000000-0000-0000-0000-000000000001', 'b1111111-1111-1111-1111-111111111111', 2, '10:00', '18:00'),
('00000000-0000-0000-0000-000000000001', 'b1111111-1111-1111-1111-111111111111', 3, '10:00', '18:00'),
('00000000-0000-0000-0000-000000000001', 'b1111111-1111-1111-1111-111111111111', 4, '10:00', '18:00'),
('00000000-0000-0000-0000-000000000001', 'b1111111-1111-1111-1111-111111111111', 5, '10:00', '19:00');

-- OMITIMOS RLS PARA LA FASE INICIAL DEL MVP COMO FUE ACORDADO
-- Las queries estarán securizadas desde las Server Actions usando el tenant_id fijo.
