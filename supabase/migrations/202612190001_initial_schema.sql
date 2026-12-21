create type public.user_role as enum ('admin','teacher','student');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role public.user_role not null default 'student',
  phone text,
  avatar_url text,
  language text not null default 'en',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.students (
  id text primary key,
  profile_id uuid unique references public.profiles(id) on delete set null,
  full_name text not null,
  email text not null,
  phone text,
  address text,
  admission_date date not null default current_date,
  status text not null default 'active',
  created_at timestamptz not null default now()
);

create table public.teachers (
  id text primary key,
  profile_id uuid unique references public.profiles(id) on delete set null,
  full_name text not null,
  email text not null,
  phone text,
  subject text,
  salary numeric(12,2),
  status text not null default 'active',
  created_at timestamptz not null default now()
);

create table public.courses (
  id text primary key,
  name text not null,
  description text,
  fee_pkr numeric(12,2) not null,
  duration text,
  teacher_id text references public.teachers(id),
  start_date date,
  status text not null default 'active',
  created_at timestamptz not null default now()
);

create table public.enrollments (
  id bigint generated always as identity primary key,
  student_id text not null references public.students(id) on delete cascade,
  course_id text not null references public.courses(id) on delete cascade,
  enrolled_at timestamptz not null default now(),
  unique(student_id, course_id)
);

create table public.attendance (
  id bigint generated always as identity primary key,
  student_id text not null references public.students(id) on delete cascade,
  course_id text not null references public.courses(id) on delete cascade,
  attendance_date date not null,
  status text not null check (status in ('present','absent','late')),
  marked_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  unique(student_id, course_id, attendance_date)
);

create table public.fees (
  id bigint generated always as identity primary key,
  student_id text not null references public.students(id) on delete cascade,
  course_id text not null references public.courses(id) on delete cascade,
  total_fee_pkr numeric(12,2) not null,
  paid_amount_pkr numeric(12,2) not null default 0,
  payment_status text not null check (payment_status in ('paid','pending','partial','unpaid')),
  updated_at timestamptz not null default now()
);

create table public.fee_payments (
  id bigint generated always as identity primary key,
  fee_id bigint not null references public.fees(id) on delete cascade,
  amount_pkr numeric(12,2) not null check (amount_pkr > 0),
  payment_method text not null,
  payment_date timestamptz not null default now(),
  recorded_by uuid references public.profiles(id),
  audit_note text
);

create table public.announcements (
  id bigint generated always as identity primary key,
  title text not null,
  body text not null,
  audience text not null default 'all',
  published boolean not null default false,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.study_resources (
  id bigint generated always as identity primary key,
  title text not null,
  description text,
  file_path text not null,
  course_id text references public.courses(id),
  created_at timestamptz not null default now()
);

create table public.chat_history (
  id bigint generated always as identity primary key,
  user_id uuid references public.profiles(id),
  message text not null,
  response text not null,
  created_at timestamptz not null default now()
);

create table public.agent_audit_logs (
  id bigint generated always as identity primary key,
  admin_id uuid not null references public.profiles(id),
  action text not null,
  details jsonb,
  created_at timestamptz not null default now()
);

create index on public.students(full_name);
create index on public.teachers(full_name);
create index on public.courses(name);
create index on public.attendance(attendance_date);
create index on public.fees(payment_status);

alter table public.profiles enable row level security;
alter table public.students enable row level security;
alter table public.teachers enable row level security;
alter table public.courses enable row level security;
alter table public.enrollments enable row level security;
alter table public.attendance enable row level security;
alter table public.fees enable row level security;
alter table public.fee_payments enable row level security;
alter table public.announcements enable row level security;
alter table public.study_resources enable row level security;
alter table public.chat_history enable row level security;
alter table public.agent_audit_logs enable row level security;
