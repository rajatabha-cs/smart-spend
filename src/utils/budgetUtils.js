function getCurrentUserId() {
  const savedUser = localStorage.getItem(
    "smartSpendCurrentUser"
  );

  if (!savedUser) {
    return null;
  }

  try {
    const user = JSON.parse(savedUser);
    return user?.id || null;
  } catch {
    return null;
  }
}



export function getMonthlyBudget() {
  const userId = getCurrentUserId();

  if (!userId) {
    return 0;
  }

  const storageKey = `smartSpendMonthlyBudget_${userId}`;

  const savedBudget = localStorage.getItem(storageKey);

  return savedBudget ? Number(savedBudget) : 0;
}

export function setMonthlyBudget(amount) {
  const numericAmount = Number(amount);

  if (
    !Number.isFinite(numericAmount) ||
    numericAmount <= 0
  ) {
    return false;
  }

  const userId = getCurrentUserId();

  if (!userId) {
    return false;
  }

  const storageKey =
    `smartSpendMonthlyBudget_${userId}`;

  localStorage.setItem(
    storageKey,
    String(numericAmount)
  );

  return true;
}

export function getCurrentMonthExpenses(
  transactions
) {
  const now = new Date();

  return transactions
    .filter((transaction) => {
      if (transaction.type !== "expense") {
        return false;
      }

      const date = new Date(transaction.date);

      if (Number.isNaN(date.getTime())) {
        return false;
      }

      return (
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear()
      );
    })
    .reduce(
      (total, transaction) =>
        total + Number(transaction.amount),
      0
    );
}

export function getBudgetPercentage(
  spent,
  budget
) {
  if (budget <= 0) {
    return 0;
  }

  return (spent / budget) * 100;
}