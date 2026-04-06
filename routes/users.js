const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { readUsers, writeUsers } = require("../database");
const { authenticate, authorize } = require("../middleware/auth");

const router = express.Router();

// Register a new user
router.post("/register", async (req, res) => {
  const { name, email, password, role = "viewer" } = req.body;

  // Validation
  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ error: "Name, email, and password are required" });
  }

  if (password.length < 6) {
    return res
      .status(400)
      .json({ error: "Password must be at least 6 characters" });
  }

  if (!["viewer", "analyst", "admin"].includes(role)) {
    return res.status(400).json({ error: "Invalid role" });
  }

  const users = readUsers();

  // Check if email already exists
  if (users.find((u) => u.email === email)) {
    return res.status(400).json({ error: "Email already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = {
    id: Date.now(),
    name,
    email,
    password: hashedPassword,
    role,
    status: "active",
    created_at: new Date().toISOString(),
  };

  users.push(newUser);
  writeUsers(users);

  res.status(201).json({
    message: "User created successfully",
    user: { id: newUser.id, name, email, role },
  });
});

// Login user
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const users = readUsers();
  const user = users.find((u) => u.email === email);

  if (!user) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  if (user.status !== "active") {
    return res
      .status(403)
      .json({ error: "Account is inactive. Contact admin." });
  }

  const isValidPassword = bcrypt.compareSync(password, user.password);
  if (!isValidPassword) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "24h" },
  );

  res.json({
    message: "Login successful",
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
    },
  });
});

// Get all users (Admin only)
router.get("/", authenticate, authorize("admin"), (req, res) => {
  const users = readUsers();
  const safeUsers = users.map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    status: u.status,
    created_at: u.created_at,
  }));
  res.json(safeUsers);
});

// Update user role (Admin only)
router.put("/:id/role", authenticate, authorize("admin"), (req, res) => {
  const { id } = req.params;
  const { role } = req.body;

  if (!["viewer", "analyst", "admin"].includes(role)) {
    return res.status(400).json({ error: "Invalid role" });
  }

  const users = readUsers();
  const userIndex = users.findIndex((u) => u.id == id);

  if (userIndex === -1) {
    return res.status(404).json({ error: "User not found" });
  }

  users[userIndex].role = role;
  writeUsers(users);

  res.json({ message: "User role updated successfully" });
});

// Update user status (Admin only)
router.patch("/:id/status", authenticate, authorize("admin"), (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!["active", "inactive"].includes(status)) {
    return res.status(400).json({ error: "Status must be active or inactive" });
  }

  const users = readUsers();
  const userIndex = users.findIndex((u) => u.id == id);

  if (userIndex === -1) {
    return res.status(404).json({ error: "User not found" });
  }

  users[userIndex].status = status;
  writeUsers(users);

  res.json({ message: `User status updated to ${status}` });
});

module.exports = router;
