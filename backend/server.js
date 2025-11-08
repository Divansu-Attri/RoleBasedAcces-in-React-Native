require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const user = require('./routes/users')
const auth = require('./routes/auth');

const app = express();

// connect db
connectDB();

app.use(cors({
    origin: "http://localhost:8081", 
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  credentials: true
}));
app.options("*", cors());

app.use(express.json());

// routes
app.use('/api/auth', auth );
app.use('/api/users', user );

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));