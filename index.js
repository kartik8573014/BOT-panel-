const express = require('express');
const multer = require('multer');
const login = require('ws3-fca');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

// 🔧 MULTER CONFIGURATION
const upload = multer({ dest: 'uploads/' });

// 🧠 BOT STATE MANAGEMENT
let botConfig = null;
let apiInstance = null;

// 📦 MIDDLEWARE SETUP
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// 🏠 HOME PAGE - Stylish UI (shortened text)
app.get('/', (req, res) => {
    res.send('<h1>🔐 K9RT||K R9JPUT Locker Bot</h1><p>Advanced Facebook Group Protection Bot</p>');
});

// 🌐 SERVER START
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Web panel running on http://0.0.0.0:${PORT}`);
    console.log(`⭐ Locker Bot - Ready to protect!`);
});
