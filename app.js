var {faker} = require('@faker-js/faker')

console.log("demo")
// import mysql package
var mysql = require('mysql2');

//  mysql connect to node
var connection = mysql.createConnection({
    host : 'localhost',
    user : 'root',
    password: 'Gugan@2508',
    database: 'join_us'
})


// select execution
var q = 'select * from users';
connection.query(q,function(error,results,fields){
    if(error) throw error;
    console.log(results);
})

// // insert execution
var i = 'insert into users (email) values ("gokul@gmail.com")';
connection.query(i,function(error,results,fields){
    if(error) throw error;
    console.log(results);
});

//  insert execution 2nd way
var person = {
    email: faker.internet.email(),
    created_at : faker.date.past()
}
connection.query('insert into users set ?', person , function(error,result){
    if(error) throw error;
    console.log(result)
})

// insert 500 users
var data = [];
for( var i=1 ;i<=500;i++){
data.push([
    faker.internet.email(),
    faker.date.past()
])
}
connection.query('insert into users (email,created_at) values ?', [data] , function(error,result){
    if(error) throw error;
    console.log(result)
})


// end connection to database
connection.end();