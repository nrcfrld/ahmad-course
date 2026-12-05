import mysql from "mysql2/promise";

// Database Connection

const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    database: "bookstore"
});

export default connection