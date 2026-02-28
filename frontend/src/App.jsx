import { useState } from "react";
import { Routes, Route, Navigate, Outlet, useOutletContext } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Portfolio from "./pages/Portfolio";
import Stocks from "./pages/Stocks";
import Transactions from "./pages/Transaction";
import UserInfo from "./pages/UserInfo";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Settings from "./pages/Settings";
import PrivateRoute from "./components/PrivateRoute";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";

function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSidebarToggle = () => {
    setSidebarOpen((prev) => !prev);
  };

  const handleSidebarClose = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="app-shell">
      <div className="bg-orb bg-orb-left" />
      <div className="bg-orb bg-orb-right" />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar onMenuToggle={handleSidebarToggle} />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <Outlet context={{ sidebarOpen, handleSidebarClose }} />
        </main>
        <Footer />
      </div>
    </div>
  );
}

function ProtectedLayout() {
  const { sidebarOpen, handleSidebarClose } = useOutletContext();

  return (
    <PrivateRoute>
      <div className="relative">
        <Sidebar isOpen={sidebarOpen} onClose={handleSidebarClose} />
        <div>
          <Outlet />
        </div>
      </div>
    </PrivateRoute>
  );
}

function App() {
  const token = localStorage.getItem("token");

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Navigate to={token ? "/dashboard" : "/login"} replace />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route element={<ProtectedLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/stocks" element={<Stocks />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/profile" element={<UserInfo />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        <Route path="*" element={<Navigate to={token ? "/dashboard" : "/login"} replace />} />
      </Route>
    </Routes>
  );
}

export default App;