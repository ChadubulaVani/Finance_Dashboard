const Navbar = ({ role, setRole }) => {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo + Title */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-lg font-bold text-white shadow-sm transition hover:scale-105">
            ₹
          </div>

          <div>
            <h1 className="text-lg font-semibold tracking-tight text-gray-900 sm:text-xl">
              Finance Dashboard
            </h1>
            <p className="text-xs text-gray-500 sm:text-sm">
              Track balances, spending, and transaction activity
            </p>
          </div>
        </div>

        {/* Role Switch */}
        <div className="flex items-center gap-3">
          <div className="hidden rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-600 sm:block">
            Current Role
          </div>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 outline-none transition hover:border-blue-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
