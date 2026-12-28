-- A teaching assignment is independent of the person's own study level and cohort.
alter table public.hb_school_roster add column teaching_cohort text
 check (teaching_cohort is null or (not manager and length(btrim(teaching_cohort)) between 1 and 64));
notify pgrst,'reload schema';
