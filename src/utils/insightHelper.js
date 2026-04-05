export const getHighestSpendingCategory = (transactions) => {
  const safeTransactions = transactions || [];
  const expenseMap = {};

  safeTransactions
    .filter((item) => item.type === "expense")
    .forEach((item) => {
      expenseMap[item.category] =
        (expenseMap[item.category] || 0) + item.amount;
    });

  const highest = Object.entries(expenseMap).sort((a, b) => b[1] - a[1])[0];

  if (!highest) {
    return { category: "N/A", amount: 0 };
  }

  return {
    category: highest[0],
    amount: highest[1],
  };
};

export const getLargestExpense = (transactions) => {
  const safeTransactions = transactions || [];
  const expenses = safeTransactions.filter((item) => item.type === "expense");

  if (!expenses.length) {
    return null;
  }

  return expenses.reduce((max, item) =>
    item.amount > max.amount ? item : max,
  );
};

export const getMonthlyComparison = (transactions) => {
  const safeTransactions = transactions || [];
  const monthlyExpenseMap = {};

  safeTransactions
    .filter((item) => item.type === "expense")
    .forEach((item) => {
      const date = new Date(item.date);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;

      monthlyExpenseMap[key] = (monthlyExpenseMap[key] || 0) + item.amount;
    });

  const entries = Object.entries(monthlyExpenseMap);

  if (entries.length < 2) {
    return {
      currentMonth: 0,
      previousMonth: 0,
      change: 0,
    };
  }

  const sorted = entries.sort((a, b) => a[0].localeCompare(b[0]));
  const previous = sorted[sorted.length - 2][1];
  const current = sorted[sorted.length - 1][1];

  const change =
    previous > 0
      ? Number((((current - previous) / previous) * 100).toFixed(1))
      : 0;

  return {
    currentMonth: current,
    previousMonth: previous,
    change,
  };
};

export const getAverageExpense = (transactions) => {
  const safeTransactions = transactions || [];
  const expenses = safeTransactions.filter((item) => item.type === "expense");

  if (!expenses.length) return 0;

  const total = expenses.reduce((sum, item) => sum + item.amount, 0);
  return Math.round(total / expenses.length);
};
