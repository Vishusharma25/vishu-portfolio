const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Setup
const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) console.error('Database opening error: ', err);
  else console.log('Connected to SQLite database.');
});

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    fname TEXT,
    lname TEXT,
    email TEXT,
    subject TEXT,
    message TEXT,
    date TEXT
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    address TEXT,
    items JSON,
    total DECIMAL(10,2),
    date TEXT
  )`);
});

// Products Mock Database (for E-commerce API)
const products = [
    { id: 1, name: "Air Jordan 1 Retro", brand: "Jordan", price: 180, category: "Men", img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500&q=60", badge: "Best Seller" },
    { id: 2, name: "Yeezy Boost 350 V2", brand: "Yeezy", price: 230, category: "Unisex", img: "https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=500&q=60", badge: "Trending" },
    { id: 3, name: "Nike Air Force 1", brand: "Nike", price: 110, category: "Men", img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&q=60", badge: "Classic" },
    { id: 4, name: "Adidas Ultraboost", brand: "Adidas", price: 190, category: "Running", img: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=500&q=60", badge: "Sale" },
    { id: 5, name: "Air Jordan 4 Retro", brand: "Jordan", price: 210, category: "Men", img: "https://images.unsplash.com/photo-1552346154-21d32810baa3?w=500&q=60", badge: "" },
    { id: 6, name: "New Balance 550", brand: "New Balance", price: 120, category: "Unisex", img: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=500&q=60", badge: "Hot" }
];
// Append dynamically more to reach 30 if needed...
for(let i=7; i<=30; i++) {
    products.push({ id: i, name: `Premium Sneaker V${i}`, brand: i%2===0?"Nike":"Adidas", price: 100+(i*5), category: "Unisex", img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&q=60", badge: "" });
}

// ── APIs ──────────────────────────────────────────

// 1. Get Products
app.get('/api/products', (req, res) => {
  res.json({ success: true, count: products.length, data: products });
});

// 2. Submit Contact Form
app.post('/api/contact', (req, res) => {
  const { fname, lname, email, subject, message } = req.body;
  if (!fname || !email || !message) {
    return res.status(400).json({ success: false, error: 'Missing required fields' });
  }
  const query = `INSERT INTO messages (fname, lname, email, subject, message, date) VALUES (?,?,?,?,?,?)`;
  db.run(query, [fname, lname, email, subject, message, new Date().toISOString()], function(err) {
    if (err) return res.status(500).json({ success: false, error: err.message });
    res.json({ success: true, id: this.lastID, message: 'Contact saved successfully to DB.' });
  });
});

// 3. Checkout Order
app.post('/api/checkout', (req, res) => {
  const { name, address, items, total } = req.body;
  const query = `INSERT INTO orders (name, address, items, total, date) VALUES (?,?,?,?,?)`;
  db.run(query, [name, address, JSON.stringify(items), total, new Date().toISOString()], function(err) {
    if (err) return res.status(500).json({ success: false, error: err.message });
    res.json({ success: true, orderId: this.lastID, message: 'Order created successfully in DB.' });
  });
});

// 4. Free AI Agent API Interface (Simulating an LLM for the portfolio)
app.post('/api/ai/chat', (req, res) => {
  const { prompt } = req.body;
  const lower = (prompt || "").toLowerCase();
  let reply = "I am Vishu's open AI Assistant. How can I help you today?";
  
  if (lower.includes('hire') || lower.includes('job') || lower.includes('work')) {
    reply = "Vishu is currently open to full-time roles and high-end freelance projects. He specializes in scalable Backend architecture, AI integration, and fluid Frontend experiences.";
  } else if (lower.includes('crypto')) {
    reply = "The CryptoPulse Dashboard is built using real WebSocket data streams to provide live, sub-second latency updates for Bitcoin and altcoins. Feel free to explore it in the portfolio.";
  } else if (lower.includes('skill') || lower.includes('tech')) {
    reply = "Vishu's core stack includes React/Next.js, Node.js, Python for Machine Learning, PostgreSQL/Redis, AWS, and Docker.";
  } else if (lower.includes('contact') || lower.includes('email')) {
    reply = "You can instantly message him using the Contact form. The backend will store it directly in our SQLite database, and he'll reply to you within 24 hours.";
  } else if (lower.length > 5) {
    reply = `You asked: "${prompt}". As Vishu's AI, I can tell you that he engineered me to assist visitors with his portfolio. Check out his 3 major projects: CryptoPulse, Solekings E-Commerce, and the AI Engineering hub!`;
  }
  
  setTimeout(() => { // Simulate network latency
    res.json({ success: true, response: reply });
  }, 800);
});

// Start Server
app.listen(PORT, () => console.log(`Backend API Server running on port ${PORT}`));
