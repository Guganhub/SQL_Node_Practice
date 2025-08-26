create table users(
    email varchar(255) primary key,
    created_at timestamp default now()
);

insert into users (email) values ('gugan@gmail.com'), ('gugan@yahoo.com');

select count(*) as count from users;