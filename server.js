
require('dotenv').config();

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;


// 1. CUSTOM MIDDLEWARE: LOG REQUESTS
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});


// 2. JSON MIDDLEWARE
app.use(express.json());


// 3. GET ROUTE: HOMEPAGE
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


// 4. POST ROUTE: CREATE USER
app.post('/user', (req, res) => {

    const { name, email } = req.body || {};

    // Check for missing data
    if (
        typeof name !== 'string' || !name.trim() ||
        typeof email !== 'string' || !email.trim()
    ) {
        return res.status(400).json({
            error: 'Both name and email are required.'
        });
    }

    res.status(201).json({
        message: `Hello, ${name.trim()}!`
    });
});


// 5. GET ROUTE: USER PROFILE
app.get('/user/:id', (req, res) => {

    const userId = req.params.id;

    res.send(`Welcome User ${userId}`);
});


// 6. HANDLE UNKNOWN ROUTES
app.use((req, res) => {
    res.status(404).json({
        error: 'Route not found.'
    });
});


// 7. ERROR-HANDLING MIDDLEWARE
app.use((err, req, res, next) => {

    if (err instanceof SyntaxError && err.status === 400) {
        return res.status(400).json({
            error: 'Invalid JSON format.'
        });
    }

    console.error(err);

    res.status(500).json({
        error: 'Internal server error.'
    });
});


// 8. START SERVER
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
