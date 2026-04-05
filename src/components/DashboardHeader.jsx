const DashboardHeader = ({ role }) => {
  return (
    <section className="mb-8 flex flex-col gap-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-gray-100 transition hover:shadow-md sm:p-6 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p className="mb-2 inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
          Financial Overview
        </p>

        <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          Welcome back 👋
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
          Monitor your financial summary, analyze spending patterns, and manage
          transactions from one clean dashboard interface.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 transition hover:bg-gray-100">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
            Active Role
          </p>
          <p className="mt-1 text-base font-semibold text-gray-900 capitalize">
            {role}
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 transition hover:bg-gray-100">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
            Access Level
          </p>
          <p className="mt-1 text-base font-semibold text-gray-900">
            {role === "admin" ? "Can manage transactions" : "View only access"}
          </p>
        </div>
      </div>
    </section>
  );
};

export default DashboardHeader;
