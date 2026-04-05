const SummaryCard = ({ title, value, subtitle, icon, accent }) => {
  const accentStyles = {
    blue: "bg-blue-50 text-blue-700 ring-blue-100",
    green: "bg-green-50 text-green-700 ring-green-100",
    red: "bg-red-50 text-red-700 ring-red-100",
    purple: "bg-purple-50 text-purple-700 ring-purple-100",
  };

  const accentClass = accentStyles[accent] || accentStyles.blue;

  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-gray-100 transition hover:shadow-md hover:-translate-y-1 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        {/* Content */}
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>

          <h3 className="mt-3 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            {value}
          </h3>

          <p className="mt-2 text-sm text-gray-500">{subtitle}</p>
        </div>

        {/* Icon */}
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl font-semibold ring-1 transition ${accentClass}`}
        >
          {icon || "₹"}
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
