const mysql = require("mysql2/promise");

// A connection pool (not a single connection) so multiple requests can query
// the database concurrently without waiting on each other.
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || "thrifthive",
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = pool;
