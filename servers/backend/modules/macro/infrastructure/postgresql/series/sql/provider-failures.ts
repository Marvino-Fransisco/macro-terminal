export const PROVIDER_FAILURES_SQL = `with recent as (
        select r.series_id, s.provider, r.status,
          row_number() over (partition by r.series_id order by r.started_at desc) as position
        from macro.ingestion_runs r join macro.series s on s.id = r.series_id
      ) select provider, series_id as "seriesId", count(*)::int as "consecutiveFailures"
        from recent where position <= 3
        group by provider, series_id having count(*) = 3 and bool_and(status = 'failed')`;
