const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { UserModel } = require('../models/UserModel');


const router = express.Router();

// Signup Route
router.post("/register", async (req, res) => {
    try {
        const { name, email, number, password } = req.body;

        const existingUser = await UserModel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const newUser = new UserModel({ name, email, number, password });
        await newUser.save();

        res.status(201).json({ message: "Signup successful" });
    } catch (error) {
        console.error("Signup error:", error);
        res.status(500).json({ message: "Signup failed", error: error.message });
    }
});

// Login Route
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    console.log("Login request received:", email, password); // ✅ Add this

    try {
        const user = await UserModel.findOne({ email });
        console.log("Found user:", user); // ✅ Add this

        if (!user) {
            return res.status(401).json({ message: "User not found" });
        }

        if (user.password !== password) {
            console.log("Invalid password"); // ✅ Add this
            return res.status(401).json({ message: "Invalid password" });
        }

        res.status(200).json({ message: "Login successful", user });
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ message: "Login failed", error });
    }
});


module.exports = router;
