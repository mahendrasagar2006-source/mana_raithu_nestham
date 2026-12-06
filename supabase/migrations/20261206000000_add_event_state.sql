-- Add a state field to events so Telangana / Andhra Pradesh events can be
-- shown first in the upcoming events lists.

alter table public.events
  add column if not exists state text not null default '';

alter table public.events
  add column if not exists official_url text;

create index if not exists events_status_state_date_idx
  on public.events (status, state, event_date);
