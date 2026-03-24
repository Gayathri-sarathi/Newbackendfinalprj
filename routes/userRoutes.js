const express = require("express");
const router = express.Router();
const User = require("../models/User");
const jwt = require("jsonwebtoken");


// 🔹 TEST route (keep this)
router.get("/test", (req, res) => {
  res.send("User route working");
});

// 🔹 REGISTER USER
router.post("/api/users/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // basic validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    // check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = new User({ name, email, password });
    await user.save();

    res.status(201).json({
      message: "User registered successfully",
      user
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

// 🔹 GET USERS (optional, but good for demo)
router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json(error);
  }
});
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    if (user.password !== password) {
      return res.status(400).json({ message: "Wrong password" });
    }

    res.json({
      token: "dummy-token",   // add this temporarily
      name: user.name,
      email: user.email,
      role: user.role
    });

  } catch (error) {
    console.error(error);   // 🔥 VERY IMPORTANT
    res.status(500).json({ message: "Server error" });
  }
});


module.exports = router;
