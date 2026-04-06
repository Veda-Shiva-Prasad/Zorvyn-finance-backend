const fs = require("fs");
const path = require("path");

// File paths for storing data
const dataPath = path.join(__dirname, "data");
const usersFile = path.join(dataPath, "users.json");
const transactionsFile = path.join(dataPath, "transactions.json");

// Create data folder if it doesn't exist
if (!fs.existsSync(dataPath)) {
  fs.mkdirSync(dataPath);
}

// Initialize users file if not exists
if (!fs.existsSync(usersFile)) {
  fs.writeFileSync(usersFile, JSON.stringify([]));
}

// Initialize transactions file if not exists
if (!fs.existsSync(transactionsFile)) {
  fs.writeFileSync(transactionsFile, JSON.stringify([]));
}

// Helper functions
const readUsers = () => {
  const data = fs.readFileSync(usersFile, "utf8");
  return JSON.parse(data);
};

const writeUsers = (users) => {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
};

const readTransactions = () => {
  const data = fs.readFileSync(transactionsFile, "utf8");
  return JSON.parse(data);
};

const writeTransactions = (transactions) => {
  fs.writeFileSync(transactionsFile, JSON.stringify(transactions, null, 2));
};

module.exports = {
  readUsers,
  writeUsers,
  readTransactions,
  writeTransactions,
};
