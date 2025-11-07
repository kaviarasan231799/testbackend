// test-mysql.js
const mysql = require('mysql2/promise');

// Replace these with your actual CloudBeaver MySQL details:
const dbConfig = {
  host: 'rapid3d-mysql.env-sgu9bmlkno',     // e.g. 'localhost' or MySQL server IP
  user: 'sa',       // e.g. 'root'
  password: 'Dyna4cast',   // your MySQL password
  database: 'rapid',   // e.g. 'testdb'
  port: 3306,                  // default MySQL port
  ssl: false,                  // disable SSL unless you use it
  multipleStatements: true,
  connectTimeout: 10000,
  // Helps avoid "Public Key Retrieval" error:
  authPlugins: {
    mysql_clear_password: () => () => Buffer.from('Dyna4cast')
  }
};

async function testConnection() {
  try {
    console.log('⏳ Connecting to MySQL...');
    const connection = await mysql.createConnection(dbConfig);
    console.log('✅ Connected successfully!');

    const [rows] = await connection.query('SELECT NOW() AS current_time;');
    console.log('🕒 Current time from DB:', rows[0].current_time);

    await connection.end();
    console.log('🔒 Connection closed.');
  } catch (err) {
    console.error('❌ Connection failed:');
    console.error(err.message);
  }
}

testConnection();
