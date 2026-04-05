const EmptyState = ({ message }) => {
  return (
    <div className="rounded-3xl bg-white p-10 text-center shadow-sm ring-1 ring-gray-100 transition hover:shadow-md">
      <div className="mb-4 text-4xl">📭</div>

      <p className="text-lg font-semibold text-gray-700">
        {message || "No transactions match your filters"}
      </p>

      <p className="mt-2 text-sm text-gray-500">
        Try adjusting your filters or adding a new transaction.
      </p>
    </div>
  );
};

export default EmptyState;
