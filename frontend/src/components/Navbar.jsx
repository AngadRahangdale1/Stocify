import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const publicLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
];

const privateLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/profile", label: "Profile" },
];

function Navbar({ onMenuToggle }) {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const navLinks = token ? privateLinks : publicLinks;
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
      return {};
    }
  });

  useEffect(() => {
    const syncUserFromStorage = () => {
      try {
        setUser(JSON.parse(localStorage.getItem("user") || "{}"));
      } catch {
        setUser({});
      }
    };

    window.addEventListener("storage", syncUserFromStorage);
    window.addEventListener("user-updated", syncUserFromStorage);

    return () => {
      window.removeEventListener("storage", syncUserFromStorage);
      window.removeEventListener("user-updated", syncUserFromStorage);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser({});
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/80 backdrop-blur-xl">
    <div className="w-full px-4 py-3 sm:px-6 lg:px-8">
    <div className="flex w-full flex-wrap items-center justify-between gap-3 md:grid md:grid-cols-[1fr_auto_1fr]">
      <div className="flex items-center gap-2 md:justify-self-start">
      <NavLink to={token ? "/dashboard" : "/login"} className="text-lg font-bold tracking-tight text-white">
        STOCKIFY
      </NavLink>

      {token && (
        <button
        onClick={onMenuToggle}
        className="rounded-md border border-blue-400/40 bg-blue-500/10 px-2.5 py-1.5 text-xs font-medium text-blue-200 transition hover:border-blue-300 hover:bg-blue-500/20 hover:text-white"
        >
        Menu
        </button>
      )}
      </div>

      <nav className="order-3 w-full md:order-none md:w-auto md:justify-self-center">
      <div className={`grid ${token ? "grid-cols-3" : "grid-cols-2"} gap-2`}>
        {navLinks.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
          `rounded-md border px-3 py-2 text-center text-sm font-medium transition ${
            isActive
            ? "border-blue-500 bg-blue-500 text-white"
            : "border-slate-400/40 text-slate-200 hover:border-blue-400 hover:text-white"
          }`
          }
        >
          {link.label}
        </NavLink>
        ))}
      </div>
      </nav>

      <div className="flex items-center gap-2 md:justify-self-end">
      {token && (
        user?.photoUrl ? (
        <img
          src={user.photoUrl}
          alt="User"
          className="h-8 w-8 rounded-full border border-slate-300/40 object-cover"
        />
        ) : (
        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300/40 bg-slate-700 text-xs font-semibold text-slate-100">
          {(user?.name || "U").charAt(0).toUpperCase()}
        </div>
        )
      )}

      {token ? (
        <button
        onClick={handleLogout}
        className="rounded-md border border-blue-500 bg-blue-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-600"
        >
        Logout
        </button>
      ) : (
        <NavLink
        to="/login"
        className="rounded-md border border-blue-500 bg-blue-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-600"
        >
        Login
        </NavLink>
      )}
      </div>
    </div>
    </div>
    </header>
  );
}

export default Navbar;

