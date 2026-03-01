const express = require('express');
const dotenv = require('dotenv');
// const connectDB = require('./config/db'); // We'll create this soon

dotenv.config();

const app = express();

// Connect Database
// connectDB(); // Placeholder for now

// Init Middleware
app.use(express.json({ extended: false }));

app.get('/', (req, res) => res.send('API Running'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
