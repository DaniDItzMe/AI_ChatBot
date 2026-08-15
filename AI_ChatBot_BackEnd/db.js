const mysql = require("mysql2");

const connection = mysql.createPool({
    host: process.env.DB_HOST ||"localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD ||"root",
    database: process.env.DB_NAME || "ai",
    connectionLimit:20
})

const db = connection.promise();

module.exports = db;