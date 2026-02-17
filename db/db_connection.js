// Import mysql2 package to interact with MySQL databases
const mysql = require('mysql2');

// Create a connection pool to MySQL
const pool = mysql.createPool({
  host: 'localhost',      
  user: 'root',
  password: 'root', 
  database: 'G00474383',
  waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Export the pool for use in other parts of the application
module.exports = pool.promise();