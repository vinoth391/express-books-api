const express = require('express');
const bookRoutes = require('./routes/book.routes');
const { loggerMiddleware } = require('./middleware/logger');

const app = express();
const PORT = 8000;

// Middleware
app.use(express.json());       
app.use(loggerMiddleware);     

// Routes
app.use('/books', bookRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`HTTP server is running on PORT ${PORT}`);
});
