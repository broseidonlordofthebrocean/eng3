const express = require('express');
const app = express();
const port = 3000;

// Route for testing
app.get('/equations', (req, res) => {
    res.json([
        { status: "ok", message: "Your API is working." }
    ]);
});

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
