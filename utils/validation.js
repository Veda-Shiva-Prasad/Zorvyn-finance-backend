// Validate transaction input
function validateTransaction(data) {
  const errors = [];

  if (!data.amount || typeof data.amount !== "number" || data.amount <= 0) {
    errors.push("Amount must be a positive number");
  }

  if (!data.type || !["income", "expense"].includes(data.type)) {
    errors.push('Type must be "income" or "expense"');
  }

  if (
    !data.category ||
    typeof data.category !== "string" ||
    data.category.trim() === ""
  ) {
    errors.push("Category is required");
  }

  if (!data.date) {
    errors.push("Date is required");
  } else {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(data.date)) {
      errors.push("Date must be in YYYY-MM-DD format");
    }
  }

  if (data.notes && data.notes.length > 500) {
    errors.push("Notes cannot exceed 500 characters");
  }

  return errors;
}

// Validate filters for transaction listing
function validateFilters(filters) {
  const validFilters = {};

  if (filters.type && ["income", "expense"].includes(filters.type)) {
    validFilters.type = filters.type;
  }

  if (filters.category) {
    validFilters.category = filters.category;
  }

  if (filters.startDate) {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (dateRegex.test(filters.startDate)) {
      validFilters.startDate = filters.startDate;
    }
  }

  if (filters.endDate) {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (dateRegex.test(filters.endDate)) {
      validFilters.endDate = filters.endDate;
    }
  }

  return validFilters;
}

module.exports = { validateTransaction, validateFilters };
