
-- find the earliest date
select date_format(min(created_at),"%M %D %Y") as earliest_date from users;

-- email of the user of earliest date
select * from users where created_at = (select min(created_at) as earliest_date from users);

-- users according to month

select monthname(created_at) as months, count(*) as count from users group by months order by count desc;

--  users with yahoo email
select count(*) as 'count_of_yahoo_users' from users where email like '%@yahoo.com'

-- calculate total no of users for each provider
select count(*) as count,case
    when email like '%@yahoo.com' then 'yahoo'
    when email like '%@gmail.com' then 'gmail'
    when email like '%@hotmail.com' then 'hotmail'
    else 'others'

    end as provider from users group by provider;