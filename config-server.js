// config-server.js - Termux Backend Server
const http = require('http');
const url = require('url');

// Your actual configuration (this stays in Termux)
const CONFIG_BACKEND = {
    // Firebase Configuration - REAL KEYS
    FIREBASE_API_KEY: "AIzaSyDgaDk_ZLkRavhkoU0YctGOSaMbI6K9HoM",
    FIREBASE_AUTH_DOMAIN: "blessing-suru.firebaseapp.com",
    FIREBASE_DATABASE_URL: "https://blessing-suru-default-rtdb.firebaseio.com",
    FIREBASE_PROJECT_ID: "blessing-suru",
    FIREBASE_STORAGE_BUCKET: "blessing-suru.firebasestorage.app",
    FIREBASE_MESSAGING_SENDER_ID: "471221755625",
    FIREBASE_APP_ID: "1:471221755625:web:94b39d206dc8130e6e5a78",
    
    // Paystack Configuration - REAL KEY
    PAYSTACK_PUBLIC_KEY: "pk_live_8ca45b9ce0a84ad58b47b187902fcc68b2e96331",
    
    // Admin Configuration
    ADMIN_EMAIL: "surublessing118@gmail.com",
    
    // Backend URL
    BACKEND_URL: "https://favs-bling-backend.onrender.com",
    
    // App Configuration
    APP_NAME: "Favs Bling",
    SUPPORT_EMAIL: "support@favsbling.com",
    
    // Features Flags
    ENABLE_BACKEND: true,
    ENABLE_PAYSTACK: true,
    ENABLE_FIREBASE: true
};

// Security token (change this to a strong random string)
const API_TOKEN = "favsbling_termux_token_2024";

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    
    // Set CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }
    
    // Verify token for all config endpoints
    const authHeader = req.headers.authorization;
    const validToken = authHeader === `Bearer ${API_TOKEN}`;
    
    if (pathname === '/config' && req.method === 'GET') {
        if (!validToken) {
            res.writeHead(401, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Unauthorized' }));
            return;
        }
        
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            success: true,
            config: CONFIG_BACKEND,
            timestamp: new Date().toISOString()
        }));
        
    } else if (pathname === '/health' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ 
            status: 'healthy', 
            service: 'Favs Bling Config Server',
            timestamp: new Date().toISOString()
        }));
        
    } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Endpoint not found' }));
    }
});

const PORT = 3000;
const HOST = '0.0.0.0'; // Listen on all interfaces

server.listen(PORT, HOST, () => {
    console.log(`🔐 Favs Bling Config Server running on http://${HOST}:${PORT}`);
    console.log(`📱 Access from your phone: http://[YOUR_TERMUX_IP]:${PORT}/config`);
    console.log(`🔑 API Token: ${API_TOKEN}`);
});

// Handle graceful shutdown
process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down config server...');
    server.close(() => {
        console.log('✅ Config server stopped');
        process.exit(0);
    });
});
