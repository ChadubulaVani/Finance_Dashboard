// 📊 Monthly Trend Data
export const getMonthlyTrendData = (transactions) => {
  const monthlyMap = {};

  transactions.forEach((item) => {
    const date = new Date(item.date);
    const monthKey = date.toLocaleString("en-IN", { month: "short" });
    const monthIndex = date.getMonth(); // for sorting

    if (!monthlyMap[monthKey]) {
      monthlyMap[monthKey] = {
        month: monthKey,
        monthIndex,
        income: 0,
        expense: 0,
      };
    }

    if (item.type === "income") {
      monthlyMap[monthKey].income += item.amount;
    } else {
      monthlyMap[monthKey].expense += item.amount;
    }
  });

  return Object.values(monthlyMap)
    .sort((a, b) => a.monthIndex - b.monthIndex) // correct month order
    .map((item) => ({
      month: item.month,
      income: item.income,
      expense: item.expense,
      balance: item.income - item.expense,
    }));
};

// 🥧 Category Breakdown Data
export const getCategoryBreakdownData = (transactions) => {
  const categoryMap = {};

  transactions
    .filter((item) => item.type === "expense")
    .forEach((item) => {
      if (!categoryMap[item.category]) {
        categoryMap[item.category] = 0;
      }
      categoryMap[item.category] += item.amount;
    });

  return Object.entries(categoryMap)
    .map(([category, amount]) => ({
      category,
      amount,
    }))
    .sort((a, b) => b.amount - a.amount); // highest first
};
