const mysql = require("mysql2"); // 🔴 Import MySQL2 package to communicate with MySQL

require("dotenv").config(); // 🔴 Load database credentials from .env

const db = mysql.createPool({ // 🔴 Create a pool of reusable database connections

    host: process.env.DB_HOST, // Retrieve database server address

    user: process.env.DB_USER, // Retrieve MySQL username

    password: process.env.DB_PASSWORD, // Retrieve MySQL password

    database: process.env.DB_NAME, // 🔴 Retrieve database name

    port: Number(process.env.DB_PORT) || 3306, // Retrieve MySQL port

    waitForConnections: true, // Wait when all connections are busy

    connectionLimit: 10, // Allow up to 10 simultaneous connections

    queueLimit: 0 // Allow unlimited queued connection requests

});

db.getConnection((error, connection) => { // 🔴 Test database connection

    if (error) { // Check if connection failed

        console.error("MySQL connection failed:", error.message); // Display error

        return; // Stop the callback

    }

    console.log("MySQL connected successfully!"); // Display successful connection

    connection.release(); // 🔴 Return connection to the pool for reuse

});

module.exports = db; // 🔴 Export database pool to server.js