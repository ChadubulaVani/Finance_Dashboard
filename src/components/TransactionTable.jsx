import EmptyState from "./EmptyState";
import { formatCurrency } from "../utils/financeHelpers";

const TransactionTable = ({ transactions, role, onEdit, onDelete }) => {
  if (!transactions.length) {
    return <EmptyState message="No transactions match your filters" />;
  }

  return (
    <div className="overflow-x-auto rounded-3xl bg-white shadow-sm ring-1 ring-gray-100 transition hover:shadow-md">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50 text-left text-gray-600">
          <tr>
            <th className="px-4 py-3">Title</th>
            <th className="px-4 py-3">Category</th>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Type</th>
            <th className="px-4 py-3 text-right">Amount</th>
            {role === "admin" && (
              <th className="px-4 py-3 text-center">Actions</th>
            )}
          </tr>
        </thead>

        <tbody>
          {transactions.map((item) => (
            <tr key={item.id} className="border-t transition hover:bg-gray-50">
              <td className="px-4 py-3 font-medium text-gray-800">
                {item.title}
              </td>

              <td className="px-4 py-3 text-gray-600">{item.category}</td>

              <td className="px-4 py-3 text-gray-600">
                {new Date(item.date).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </td>

              <td className="px-4 py-3">
                <span
                  className={`rounded-full px-2 py-1 text-xs font-semibold capitalize ${
                    item.type === "income"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {item.type}
                </span>
              </td>

              <td className="px-4 py-3 text-right font-semibold text-gray-900">
                {formatCurrency(item.amount)}
              </td>

              {role === "admin" && (
                <td className="px-4 py-3">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => onEdit(item)}
                      className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 transition hover:bg-blue-100"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(item.id)}
                      className="rounded-lg bg-red-50 px-3 py-1 text-xs font-medium text-red-700 transition hover:bg-red-100"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;
