
CREATE OR REPLACE FUNCTION fetch_transactions(
    range_arg VARCHAR DEFAULT 'last30days',
    limit_arg INT DEFAULT 20,
    offset_arg INT DEFAULT 0 
)
returns SETOF transactions as $$
DECLARE
    startDate timestamp;
    endDate timestamp := now(); 
BEGIN
    case range_arg
        when 'last24hours' then 
            startDate := now() - interval '24 hours';
        when 'last7days' then 
            startDate := now() - interval '7 days';
        when 'last30days' then 
            startDate := now() - interval '30 days';
        when 'last12months' then 
            startDate := now() - interval '12 months';
        else 
            startDate := now() - interval '30 days'; 
    end case;

    return query select * from  transactions
    where created_at between startDate and endDate
    order by created_at desc, id desc
    limit limit_arg offset offset_arg;
end;
$$ LANGUAGE plpgsql;