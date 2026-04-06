const express = require("express");
const { readTransactions, writeTransactions } = require("../database");
const { authenticate, authorize } = require("../middleware/auth");
const { validateTransaction, validateFilters } = require("../utils/validation");

const router = express.Router();

// Create transaction (Analyst or Admin)
router.post("/", authenticate, authorize("analyst", "admin"), (req, res) => {
  const { amount, type, category, date, notes } = req.body;

  // Validate input
  const errors = validateTransaction({ amount, type, category, date, notes });
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const transactions = readTransactions();

  const newTransaction = {
    id: Date.now(),
    amount,
    type,
    category,
    date,
    notes: notes || null,
    user_id: req.user.id,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  transactions.push(newTransaction);
  writeTransactions(transactions);

  res.status(201).json({
    message: "Transaction created successfully",
    transaction: newTransaction,
  });
});

// Get all transactions (All authenticated users)
router.get(
  "/",
  authenticate,
  authorize("viewer", "analyst", "admin"),
  (req, res) => {
    let transactions = readTransactions();
    const filters = validateFilters(req.query);

    // Apply filters
    if (filters.type) {
      transactions = transactions.filter((t) => t.type === filters.type);
    }

    if (filters.category) {
      transactions = transactions.filter(
        (t) => t.category === filters.category,
      );
    }

    if (filters.startDate) {
      transactions = transactions.filter((t) => t.date >= filters.startDate);
    }

    if (filters.endDate) {
      transactions = transactions.filter((t) => t.date <= filters.endDate);
    }

    // Sort by date descending
    transactions.sort((a, b) => new Date(b.date) - new Date(a.date));

    // Pagination
    const limit = parseInt(req.query.limit) || 50;
    const page = parseInt(req.query.page) || 1;
    const start = (page - 1) * limit;
    const end = start + limit;

    const paginatedTransactions = transactions.slice(start, end);

    res.json({
      transactions: paginatedTransactions,
      pagination: {
        page,
        limit,
        total: transactions.length,
        totalPages: Math.ceil(transactions.length / limit),
      },
    });
  },
);

// Get single transaction (All authenticated users)
router.get(
  "/:id",
  authenticate,
  authorize("viewer", "analyst", "admin"),
  (req, res) => {
    const { id } = req.params;
    const transactions = readTransactions();
    const transaction = transactions.find((t) => t.id == id);

    if (!transaction) {
      return res.status(404).json({ error: "Transaction not found" });
    }

    res.json(transaction);
  },
);

// Update transaction (Analyst or Admin) - FIXED with updated_at
router.put("/:id", authenticate, authorize("analyst", "admin"), (req, res) => {
  const { id } = req.params;
  const { amount, type, category, date, notes } = req.body;

  // Validate input
  const errors = validateTransaction({ amount, type, category, date, notes });
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const transactions = readTransactions();
  const transactionIndex = transactions.findIndex((t) => t.id == id);

  if (transactionIndex === -1) {
    return res.status(404).json({ error: "Transaction not found" });
  }

  transactions[transactionIndex] = {
    ...transactions[transactionIndex],
    amount,
    type,
    category,
    date,
    notes: notes || null,
    updated_at: new Date().toISOString(),
  };

  writeTransactions(transactions);

  res.json({
    message: "Transaction updated successfully",
    transaction: transactions[transactionIndex],
  });
});

// Delete transaction (Admin only)
router.delete("/:id", authenticate, authorize("admin"), (req, res) => {
  const { id } = req.params;
  const transactions = readTransactions();
  const transactionIndex = transactions.findIndex((t) => t.id == id);

  if (transactionIndex === -1) {
    return res.status(404).json({ error: "Transaction not found" });
  }

  transactions.splice(transactionIndex, 1);
  writeTransactions(transactions);

  res.json({ message: "Transaction deleted successfully" });
});

module.exports = router;
