// 💰 Format Currency
export const formatCurrency = (value) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value || 0);
};

// 📊 Finance Summary
export const calculateFinanceSummary = (transactions) => {
  const safeTransactions = transactions || [];

  const totalIncome = safeTransactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpenses = safeTransactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalBalance = totalIncome - totalExpenses;

  const savingsRate =
    totalIncome > 0 ? ((totalBalance / totalIncome) * 100).toFixed(1) : "0.0";

  return {
    totalIncome,
    totalExpenses,
    totalBalance,
    savingsRate,
  };
};
