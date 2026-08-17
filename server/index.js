const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// MySQL Connection Pool connecting to Clever Cloud
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  ssl: { rejectUnauthorized: false }
});

// Test Database Connection
db.getConnection((err, connection) => {
  if (err) {
    console.error('Database connection failed:', err.message);
  } else {
    console.log('Successfully connected to Clever Cloud MySQL Database!');
    connection.release();
  }
});

// Route 1: Get Catalog Services from Web MySQL
app.get('/api/services', (req, res) => {
  db.query('SELECT * FROM services', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Route 2: Submit Technical Inquiry to Web MySQL
app.post('/api/inquiries', (req, res) => {
  const { client_name, client_email, service_category, message } = req.body;
  const sql = 'INSERT INTO technical_inquiries (client_name, client_email, service_category, message) VALUES (?, ?, ?, ?)';
  
  db.query(sql, [client_name, client_email, service_category, message], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: 'Inquiry saved to cloud database!', inquiryId: result.insertId });
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend server active on http://localhost:${PORT}`));