export function getTotalIncome(transactions) {
  return transactions
    .filter((transaction) => transaction.type === "income")
    .reduce(
      (total, transaction) => total + transaction.amount,
      0
    );
}

export function getTotalExpenses(transactions) {
  return transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce(
      (total, transaction) => total + transaction.amount,
      0
    );
}

export function getBalance(transactions) {
  const income = getTotalIncome(transactions);
  const expenses = getTotalExpenses(transactions);

  return income - expenses;
}

export function getCategoryTotals(transactions) {
  return transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((categories, transaction) => {
      const category = transaction.category;

      categories[category] =
        (categories[category] || 0) + transaction.amount;

      return categories;
    }, {});
}

export function formatCurrency(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}