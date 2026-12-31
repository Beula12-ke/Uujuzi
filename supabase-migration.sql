-- Run this in Supabase SQL Editor

-- Role, availability, completion
alter table public.profiles
  add column if not exists role text default 'worker' check (role in ('worker','client')),
  add column if not exists is_available boolean default true,
  add column if not exists skills text[] default '{}',
  add column if not exists whatsapp text;

-- Notifications
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete cascade,
  title text not null,
  body text,
  link text,
  is_read boolean default false,
  created_at timestamptz default now()
);

alter table public.notifications enable row level security;
drop policy if exists "Users manage own notifications" on public.notifications;
create policy "Users manage own notifications" on public.notifications
  for all using (auth.uid() = profile_id) with check (auth.uid() = profile_id);

-- Booking messages
create table if not exists public.booking_messages (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid references public.bookings(id) on delete cascade,
  sender_id uuid references public.profiles(id),
  content text not null,
  created_at timestamptz default now()
);

alter table public.booking_messages enable row level security;
drop policy if exists "Booking participants read messages" on public.booking_messages;
create policy "Booking participants read messages" on public.booking_messages
  for select using (
    exists (
      select 1 from public.bookings b
      where b.id = booking_id and (b.client_id = auth.uid() or b.worker_id = auth.uid())
    )
  );
drop policy if exists "Booking participants send messages" on public.booking_messages;
create policy "Booking participants send messages" on public.booking_messages
  for insert with check (
    auth.uid() = sender_id and exists (
      select 1 from public.bookings b
      where b.id = booking_id and (b.client_id = auth.uid() or b.worker_id = auth.uid())
    )
  );

-- Auto-notify worker when a booking is created
create or replace function public.notify_booking_created()
returns trigger as $$
begin
  insert into public.notifications (profile_id, title, body, link)
  values (new.worker_id, 'New booking request', coalesce(new.description, 'A client requested your service'), '/dashboard');
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_booking_created on public.bookings;
create trigger on_booking_created
  after insert on public.bookings
  for each row execute procedure public.notify_booking_created();

-- Auto-notify client on status change
create or replace function public.notify_booking_status()
returns trigger as $$
begin
  if new.status <> old.status then
    insert into public.notifications (profile_id, title, body, link)
    values (new.client_id, 'Booking ' || new.status, 'Your ' || new.trade || ' booking is now ' || new.status, '/dashboard');
  end if;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_booking_status_changed on public.bookings;
create trigger on_booking_status_changed
  after update on public.bookings
  for each row execute procedure public.notify_booking_status();
