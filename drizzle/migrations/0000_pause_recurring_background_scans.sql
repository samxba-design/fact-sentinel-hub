DO $$
DECLARE
  job_record RECORD;
BEGIN
  FOR job_record IN
    SELECT jobid
    FROM cron.job
    WHERE jobname IN (
      'scheduled-scan-every-6h',
      'scheduled-scan-hourly',
      'check-spikes-every-15m',
      'check-spikes-every-15min'
    )
  LOOP
    PERFORM cron.unschedule(job_record.jobid);
  END LOOP;
END $$;

UPDATE public.tracking_profiles
SET scan_schedule = 'manual'
WHERE scan_schedule IS DISTINCT FROM 'manual';