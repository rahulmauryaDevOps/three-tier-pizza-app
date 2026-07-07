require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Pizza Backend Running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/menu", require("./routes/menuRoutes"));

app.use("/api/orders", require("./routes/orderRoutes"));