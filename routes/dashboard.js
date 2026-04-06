const express = require("express");
const { readTransactions } = require("../database");
const { authenticate, authorize } = require("../middleware/auth");

const router = express.Router();

// Helper function to get ISO week number
function getWeekNumber(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
  const week1 = new Date(d.getFullYear(), 0, 4);
  const weekNumber =
    1 +
    Math.round(((d - week1) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) / 7);
  return `${d.getFullYear()}-W${weekNumber.toString().padStart(2, "0")}`;
}

// Get dashboard summary (All authenticated users)
router.get(
  "/summary",
  authenticate,
  authorize("viewer", "analyst", "admin"),
  (req, res) => {
    const transactions = readTransactions();

    let totalIncome = 0;
    let totalExpenses = 0;

    transactions.forEach((t) => {
      if (t.type === "income") {
        totalIncome += t.amount;
      } else if (t.type === "expense") {
        totalExpenses += t.amount;
      }
    });

    const netBalance = totalIncome - totalExpenses;

    res.json({
      total_income: totalIncome,
      total_expenses: totalExpenses,
      net_balance: netBalance,
      currency: "INR",
    });
  },
);

// Get category-wise totals
router.get(
  "/category-wise",
  authenticate,
  authorize("viewer", "analyst", "admin"),
  (req, res) => {
    const transactions = readTransactions();

    const incomeCategories = {};
    const expenseCategories = {};

    transactions.forEach((t) => {
      if (t.type === "income") {
        incomeCategories[t.category] =
          (incomeCategories[t.category] || 0) + t.amount;
      } else if (t.type === "expense") {
        expenseCategories[t.category] =
          (expenseCategories[t.category] || 0) + t.amount;
      }
    });

    const incomeArray = Object.keys(incomeCategories).map((category) => ({
      category,
      type: "income",
      total: incomeCategories[category],
    }));

    const expenseArray = Object.keys(expenseCategories).map((category) => ({
      category,
      type: "expense",
      total: expenseCategories[category],
    }));

    res.json({
      income: incomeArray,
      expenses: expenseArray,
    });
  },
);

// Get recent transactions
router.get(
  "/recent",
  authenticate,
  authorize("viewer", "analyst", "admin"),
  (req, res) => {
    const transactions = readTransactions();
    const limit = parseInt(req.query.limit) || 10;

    // Sort by date descending and get recent
    const recentTransactions = transactions
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, limit);

    res.json({
      recent_transactions: recentTransactions,
      count: recentTransactions.length,
    });
  },
);

// Get monthly/weekly trends (Analyst and Admin only) - FIXED weekly calculation
router.get(
  "/trends",
  authenticate,
  authorize("analyst", "admin"),
  (req, res) => {
    const transactions = readTransactions();
    const period = req.query.period || "monthly";

    const trends = {};

    transactions.forEach((t) => {
      let periodKey;
      if (period === "weekly") {
        periodKey = getWeekNumber(t.date);
      } else {
        periodKey = t.date.substring(0, 7);
      }

      if (!trends[periodKey]) {
        trends[periodKey] = { income: 0, expense: 0 };
      }

      if (t.type === "income") {
        trends[periodKey].income += t.amount;
      } else {
        trends[periodKey].expense += t.amount;
      }
    });

    // Convert to array and sort
    const trendsArray = Object.keys(trends)
      .sort()
      .map((period) => ({
        period,
        income: trends[period].income,
        expense: trends[period].expense,
      }))
      .slice(-12);

    res.json({
      period,
      trends: trendsArray,
    });
  },
);

module.exports = router;
