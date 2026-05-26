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
drop table if exists public.waiting_list cascade;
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
    duration integer not null default 30, -- en minutos, renombrado para compatibilidad con la UI
    buffer_minutes integer not null default 5,
    category text not null default 'haircut',
    is_popular boolean not null default false,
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
    specialty text not null,
    experience integer not null default 5,
    rating numeric(3,2) not null default 4.80,
    review_count integer not null default 0,
    avatar_url text,
    bio text,
    instagram text,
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
    day_of_week integer not null check (day_of_week between 0 and 6), -- 0=Domingo, 6=Sábado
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
    
    booking_date date not null, -- Guardado explícito para fácil filtrado diario
    start_time timestamptz not null,
    end_time timestamptz not null,
    
    total_price integer not null,
    status text not null check (status in ('draft', 'pending', 'confirmed', 'completed', 'cancelled', 'no_show')),
    
    -- Para expiracion automatica de draft locks
    expires_at timestamptz,
    notes text,
    
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    deleted_at timestamptz,

    constraint check_dates check (end_time > start_time)
);
-- Índices vitales para el algoritmo de disponibilidad y queries comunes
create index idx_bookings_tenant on public.bookings(tenant_id);
create index idx_bookings_date on public.bookings(tenant_id, booking_date);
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
-- 10. WAITING LIST (Lista de Espera)
-- ==========================================
create table public.waiting_list (
    id uuid default uuid_generate_v4() primary key,
    tenant_id uuid not null references public.tenants(id) on delete cascade,
    client_name text not null,
    client_phone text not null,
    client_email text not null,
    booking_date date not null,
    barber_id uuid not null references public.barbers(id) on delete cascade,
    preferred_time text not null default 'Cualquier horario',
    status text not null default 'active' check (status in ('active', 'scheduled', 'cancelled')),
    created_at timestamptz not null default now()
);
create index idx_waiting_list_lookup on public.waiting_list(tenant_id, booking_date, status);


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

-- Seed de Barberos (9 en total)
insert into public.barbers (id, tenant_id, name, specialty, experience, rating, review_count, avatar_url, bio, instagram) values 
('b1111111-1111-1111-1111-111111111111', '00000000-0000-0000-0000-000000000001', 'Kike Leal', 'Classic Cuts & Fades', 10, 4.90, 312, null, 'Especialista en cortes tradicionales de tijera y degradados de alta definición con un toque moderno.', '@__kike__leal__'),
('b2222222-2222-2222-2222-222222222222', '00000000-0000-0000-0000-000000000001', 'Bastián', 'Fade Premium & Line Art', 6, 4.80, 194, null, 'Maestro del degradado premium y diseños geométricos detallados. Precisión garantizada.', '@_.b44stian.__'),
('b3333333-3333-3333-3333-333333333333', '00000000-0000-0000-0000-000000000001', 'Matías Barber', 'Beard Sculpting & Grooming', 8, 4.90, 218, null, 'Experto en el modelado y perfilado de barba con ritual de toalla caliente y tratamientos de hidratación.', '@matiibarber_23'),
('b4444444-4444-4444-4444-444444444444', '00000000-0000-0000-0000-000000000001', 'Driuzzz', 'Modern & Urban Styles', 5, 4.70, 105, null, 'Trae los últimos estilos urbanos y tendencias callejeras directo a Osorno. Creatividad al máximo.', '@driuzzz._'),
('b5555555-5555-5555-5555-555555555555', '00000000-0000-0000-0000-000000000001', 'Mati Ignacio', 'Skin Fades & Clean Cuts', 7, 4.80, 172, null, 'Degradados al ras impecables y cortes limpios diseñados para resaltar tu estructura facial.', '@mati_ignacio_10_'),
('b6666666-6666-6666-6666-666666666666', '00000000-0000-0000-0000-000000000001', 'Jota Barber', 'Design & Tribal Cuts', 9, 4.90, 256, null, 'Especialista en arte capilar, diseños tribales complejos y personalización extrema de cortes.', '@bvrber_jota'),
('b7777777-7777-7777-7777-777777777777', '00000000-0000-0000-0000-000000000001', 'Gabriel Garcés', 'Classic Razor Shaving', 12, 5.00, 384, null, 'La experiencia clásica definitiva. Afeitado tradicional a navaja, toallas calientes y masajes relajantes.', '@gabrielgarces86'),
('b8888888-8888-8888-8888-888888888888', '00000000-0000-0000-0000-000000000001', 'Yona Barber', 'Textured Crops & Styling', 6, 4.80, 149, null, 'Maestro de las texturas, cortes modernos desordenados y styling con productos de alta gama.', '@yonabarber_7'),
('b9999999-9999-9999-9999-999999999999', '00000000-0000-0000-0000-000000000001', 'Tony Barber', 'VIP Full Experience', 15, 4.90, 412, null, 'Con más de 15 años en el rubro, Tony ofrece un servicio de asesoría y corte VIP incomparable.', '@tony.ybarber');

-- Seed de Servicios (6 en total)
insert into public.services (id, tenant_id, name, description, price, duration, buffer_minutes, category, is_popular) values 
('c1111111-1111-1111-1111-111111111111', '00000000-0000-0000-0000-000000000001', 'Corte de Cabello Premium', 'Corte tradicional o moderno a máquina y tijera. Incluye perfilado de cejas y línea de regalo.', 10000, 30, 5, 'haircut', true),
('c2222222-2222-2222-2222-222222222222', '00000000-0000-0000-0000-000000000001', 'Perfilado de Barba Imperial', 'Diseño y afeitado de barba con navaja, incluye toallas calientes, aceites de hidratación y bálsamo.', 5000, 25, 5, 'beard', false),
('c3333333-3333-3333-3333-333333333333', '00000000-0000-0000-0000-000000000001', 'Diseño de Autor', 'Diseños geométricos, tribales o líneas personalizadas integradas a tu corte. Estilo único.', 2000, 20, 5, 'design', false),
('c4444444-4444-4444-4444-444444444444', '00000000-0000-0000-0000-000000000001', 'Combo Black Diamond (Corte + Barba)', 'El combo definitivo: corte de cabello premium + perfilado de barba imperial. Cejas y línea de regalo incluidas.', 14000, 50, 10, 'combo', true),
('c5555555-5555-5555-5555-555555555555', '00000000-0000-0000-0000-000000000001', 'Experiencia VIP Black Diamond', 'El servicio premium completo. Corte de cabello + barba imperial + exfoliación facial + mascarilla de carbón y bebida de cortesía.', 25000, 80, 10, 'vip', true),
('c6666666-6666-6666-6666-666666666666', '00000000-0000-0000-0000-000000000001', 'Perfilado de Cejas Express', 'Limpieza y definición de cejas con navaja para un marco visual impecable.', 3000, 15, 5, 'facial', false);

-- Seed de Horarios de Barberos (Lunes a Sábado)
insert into public.barber_schedules (tenant_id, barber_id, day_of_week, start_time, end_time) 
select 
    '00000000-0000-0000-0000-000000000001'::uuid, 
    b.id, 
    bh.day_of_week, 
    case when bh.day_of_week = 6 then '10:00'::time else '09:00'::time end, 
    case when bh.day_of_week = 6 then '18:00'::time else '20:00'::time end
from public.barbers b
cross join public.business_hours bh;

-- OMITIMOS RLS PARA LA FASE INICIAL DEL MVP COMO FUE ACORDADO
-- Las queries estarán securizadas desde las Server Actions usando el tenant_id fijo.
