// index.js - Minimal Express app


const express = require('express');
const app = express();


// Use environment PORT (for cloud/CI) or 3000 as fallback
const PORT = process.env.PORT || 3000;


// Single route: GET /
app.get('/', (req, res) => {
// respond with plain text message required by the task
res.type('text').send('DevOps Pipeline Working');
});


// Start the HTTP server
app.listen(PORT, () => {
console.log(`Server listening on port ${PORT}`);
});