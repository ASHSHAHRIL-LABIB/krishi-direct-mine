const mysql = require("mysql");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "krishi_direct"
});

db.connect((err) => {
    if(err){
        console.error("Error connecting to MySQL: ", err);
    } else{
        console.log("Connected to MySQL database!");
    }
});

module.exports = db;

/*
db is a MySQL connection object created by mysql.createConnection.

You connect once here, and then export it.

module.exports = db; makes this connection available to other files.
*/