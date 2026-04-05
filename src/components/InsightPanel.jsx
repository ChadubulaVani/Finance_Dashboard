import InsightCard from "./InsightCard";
import { formatCurrency } from "../utils/financeHelpers";

const InsightsPanel = ({
  highestCategory,
  largestExpense,
  monthlyComparison,
  averageExpense,
  transactionCount,
}) => {
  const change = Number(monthlyComparison?.change || 0);
  const isIncrease = change > 0;

  return (
    <section className="mt-8">
      {/* Header */}
      <div className="mb-6">
        <p className="text-sm font-medium uppercase tracking-wide text-gray-500">
          Insights
        </p>

        <h3 className="mt-1 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          Financial Insights & Analytics
        </h3>

        <p className="mt-2 max-w-2xl text-sm text-gray-600">
          Key observations generated from your transaction data to help you
          understand spending patterns and financial behavior.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
        {/* Highest Spending */}
        <InsightCard
          title="Top Spending Category"
          value={highestCategory?.category || "N/A"}
          description={
            highestCategory?.amount
              ? `You spent the most on ${
                  highestCategory.category
                } (${formatCurrency(highestCategory.amount)} total).`
              : "No expense data available."
          }
        />

        {/* Largest Expense */}
        <InsightCard
          title="Largest Expense"
          value={largestExpense ? formatCurrency(largestExpense.amount) : "₹0"}
          description={
            largestExpense
              ? `${largestExpense.title} was your highest single expense.`
              : "No expense transaction available."
          }
        />

        {/* Monthly Change */}
        <InsightCard
          title="Monthly Expense Trend"
          value={`${change}%`}
          description={`Expenses ${
            isIncrease ? "increased 📈" : "decreased 📉"
          } compared to last month. Current: ${formatCurrency(
            monthlyComparison?.currentMonth || 0,
          )}, Previous: ${formatCurrency(
            monthlyComparison?.previousMonth || 0,
          )}.`}
        />

        {/* Average */}
        <InsightCard
          title="Average Expense"
          value={formatCurrency(averageExpense || 0)}
          description="Average amount spent per transaction."
        />

        {/* Count */}
        <InsightCard
          title="Total Transactions"
          value={transactionCount || 0}
          description="Total number of income and expense entries."
        />
      </div>
    </section>
  );
};

export default InsightsPanel;
