require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const { HoldingsModel } = require('./models/HoldingsModel');
const { PositionsModel } = require('./models/PositionsModel');

const app = express();
const PORT = process.env.PORT || 3002;
const MONGO_URI = process.env.MONGO_URI;

app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

app.use('/api/auth', authRoutes);

// ✅ CONNECT TO DB FIRST, THEN START SERVER
console.log("MONGO_URI:", MONGO_URI);  // add this before mongoose.connect
mongoose.connect(MONGO_URI)
    .then(() => {
        console.log("✅ MongoDB connected!");
        app.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
        });
    })
    .catch(err => {
        console.error("❌ Failed to connect to MongoDB:", err);
    });

app.get("/", (req, res) => {
    res.send("Backend is working");
});

app.get("/allHoldings", async (req, res) => {
    try {
        let allHoldings = await HoldingsModel.find({});
        res.json(allHoldings);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch holdings" });
    }
});

app.get("/allPositions", async (req, res) => {
    try {
        let allPositions = await PositionsModel.find({});
        res.json(allPositions);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch positions" });
    }
});



