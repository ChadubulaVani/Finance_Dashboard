const TransactionFilters = ({
  search,
  setSearch,
  typeFilter,
  setTypeFilter,
  categoryFilter,
  setCategoryFilter,
  sortBy,
  setSortBy,
}) => {
  const handleReset = () => {
    setSearch("");
    setTypeFilter("all");
    setCategoryFilter("all");
    setSortBy("date");
  };

  return (
    <div className="flex flex-col gap-3 rounded-3xl bg-white p-4 shadow-sm ring-1 ring-gray-100 transition hover:shadow-md sm:flex-row sm:items-center sm:justify-between">
      {/* Search */}
      <input
        type="text"
        placeholder="Search transactions..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 sm:w-64"
      />

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="rounded-xl border px-3 py-2 text-sm transition hover:border-blue-400"
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-xl border px-3 py-2 text-sm transition hover:border-blue-400"
        >
          <option value="all">All Categories</option>
          <option value="Food">Food</option>
          <option value="Housing">Housing</option>
          <option value="Utilities">Utilities</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Entertainment">Entertainment</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="rounded-xl border px-3 py-2 text-sm transition hover:border-blue-400"
        >
          <option value="date">Sort by Date</option>
          <option value="amount">Sort by Amount</option>
        </select>

        {/* Reset Button */}
        <button
          onClick={handleReset}
          className="rounded-xl border px-3 py-2 text-sm transition hover:bg-gray-100"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default TransactionFilters;
