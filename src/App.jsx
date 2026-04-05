import { useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import DashboardHeader from "./components/DashboardHeader";
import SummaryCard from "./components/SummaryCards";
import BalanceTrendChart from "./components/BalanceTrendChart";
import SpendingBreakdownChart from "./components/SpendingBreakdownChart";
import InsightsPanel from "./components/InsightPanel";
import TransactionTable from "./components/TransactionTable";
import TransactionFilters from "./components/TransactionFilters";
import TransactionFormModal from "./components/TransactionFormModal";
import Footer from "./components/Footer";
import mockTransactions from "./data/mocktransactions";

import {
  calculateFinanceSummary,
  formatCurrency,
} from "./utils/financeHelpers";

import {
  getMonthlyTrendData,
  getCategoryBreakdownData,
} from "./utils/chartHelpers";

import {
  getHighestSpendingCategory,
  getLargestExpense,
  getMonthlyComparison,
  getAverageExpense,
} from "./utils/insightHelper";

function App() {
  const [role, setRole] = useState("viewer");

  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem("finance-transactions");
      return saved ? JSON.parse(saved) : mockTransactions;
    } catch {
      return mockTransactions;
    }
  });

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  useEffect(() => {
    localStorage.setItem("finance-transactions", JSON.stringify(transactions));
  }, [transactions]);

  const summary = useMemo(
    () => calculateFinanceSummary(transactions),
    [transactions],
  );

  const monthlyTrendData = useMemo(
    () => getMonthlyTrendData(transactions),
    [transactions],
  );

  const categoryBreakdownData = useMemo(
    () => getCategoryBreakdownData(transactions),
    [transactions],
  );

  const highestCategory = useMemo(
    () => getHighestSpendingCategory(transactions),
    [transactions],
  );

  const largestExpense = useMemo(
    () => getLargestExpense(transactions),
    [transactions],
  );

  const monthlyComparison = useMemo(
    () => getMonthlyComparison(transactions),
    [transactions],
  );

  const averageExpense = useMemo(
    () => getAverageExpense(transactions),
    [transactions],
  );

  const filteredTransactions = useMemo(() => {
    let data = [...transactions];

    if (search) {
      data = data.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (typeFilter !== "all") {
      data = data.filter((item) => item.type === typeFilter);
    }

    if (categoryFilter !== "all") {
      data = data.filter((item) => item.category === categoryFilter);
    }

    data.sort((a, b) =>
      sortBy === "amount"
        ? b.amount - a.amount
        : new Date(b.date) - new Date(a.date),
    );

    return data;
  }, [transactions, search, typeFilter, categoryFilter, sortBy]);

  const handleAddTransaction = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const handleEditTransaction = (transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleDeleteTransaction = (id) => {
    if (!window.confirm("Delete this transaction?")) return;
    setTransactions((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSaveTransaction = (data) => {
    if (editingTransaction) {
      setTransactions((prev) =>
        prev.map((item) =>
          item.id === editingTransaction.id ? { ...item, ...data } : item,
        ),
      );
    } else {
      const newTransaction = {
        id: Date.now(),
        ...data,
      };
      setTransactions((prev) => [newTransaction, ...prev]);
    }

    handleCloseModal();
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTransaction(null);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar role={role} setRole={setRole} />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <DashboardHeader role={role} />

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SummaryCard
            title="Total Balance"
            value={formatCurrency(summary.totalBalance)}
            subtitle="Current net available balance"
            icon="₹"
            accent="blue"
          />
          <SummaryCard
            title="Total Income"
            value={formatCurrency(summary.totalIncome)}
            subtitle="All credited income sources"
            icon="↗"
            accent="green"
          />
          <SummaryCard
            title="Total Expenses"
            value={formatCurrency(summary.totalExpenses)}
            subtitle="Overall spending across categories"
            icon="↘"
            accent="red"
          />
          <SummaryCard
            title="Savings Rate"
            value={`${summary.savingsRate}%`}
            subtitle="Income retained after expenses"
            icon="%"
            accent="purple"
          />
        </section>

        <section className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <BalanceTrendChart data={monthlyTrendData} />
          </div>
          <div>
            <SpendingBreakdownChart data={categoryBreakdownData} />
          </div>
        </section>

        <InsightsPanel
          highestCategory={highestCategory}
          largestExpense={largestExpense}
          monthlyComparison={monthlyComparison}
          averageExpense={averageExpense}
          transactionCount={transactions.length}
        />

        <section className="mt-6">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:justify-between">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Transactions</h3>
              <p className="text-sm text-gray-500">
                Search and manage your transactions.
              </p>
            </div>

            {role === "admin" && (
              <button
                onClick={handleAddTransaction}
                className="rounded-xl bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
              >
                Add Transaction
              </button>
            )}
          </div>

          <TransactionFilters
            search={search}
            setSearch={setSearch}
            typeFilter={typeFilter}
            setTypeFilter={setTypeFilter}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />

          <div className="mt-4">
            <TransactionTable
              transactions={filteredTransactions}
              role={role}
              onEdit={handleEditTransaction}
              onDelete={handleDeleteTransaction}
            />
          </div>
        </section>
      </main>

      {/* ✅ Footer Added */}
      <Footer />

      <TransactionFormModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveTransaction}
        editingTransaction={editingTransaction}
      />
    </div>
  );
}

export default App;
