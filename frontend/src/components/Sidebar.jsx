import { NavLink } from "react-router-dom";

const sidebarLinks = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/stocks", label: "Stocks" },
  { to: "/transactions", label: "Transactions" },
  { to: "/profile", label: "Profile" },
  { to: "/settings", label: "Settings" },
];

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <button
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60"
          aria-label="Close sidebar"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 h-screen w-72 transform border-r border-white/15 bg-black/95 p-4 pt-20 transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="px-2 text-base font-semibold text-white">stockify</p>
            <p className="px-2 text-xs uppercase tracking-[0.24em] text-neutral-400">Sidebar</p>
          </div>
          <button
            onClick={onClose}
			className="rounded-md border border-blue-400/40 bg-blue-500/10 px-2 py-1 text-xs text-blue-200 transition hover:border-blue-300 hover:bg-blue-500/20 hover:text-white"
          >
            Close
          </button>
        </div>

        <nav className="space-y-2">
          {sidebarLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={onClose}
              className={({ isActive }) =>
                `block rounded-md border px-3 py-2 text-sm font-medium transition ${
                  isActive
					? "border-blue-500 bg-blue-500 text-white"
					: "border-slate-400/30 text-slate-200 hover:border-blue-400 hover:text-white"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
