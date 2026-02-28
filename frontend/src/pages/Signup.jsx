import { useState } from "react";
import API from "../api/axios";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/signup", formData);
      alert("Signup Successful");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Signup Failed");
    }
  };

  return (
  <div className="mx-auto grid min-h-[75vh] items-center gap-6 lg:grid-cols-2">
    <section className="ui-panel card-3d float-subtle p-6 sm:p-8">
    <p className="text-xs uppercase tracking-[0.28em] text-neutral-400">Create Account</p>
    <h1 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">Start building your investing workflow.</h1>
    <p className="mt-4 max-w-lg text-sm leading-6 text-neutral-300">
      One account gives you access to stocks, portfolio tracking, and transaction insights.
    </p>
    </section>

    <form onSubmit={handleSubmit} className="ui-panel card-3d shine-line w-full p-5 sm:p-7">
    <h2 className="text-2xl font-semibold text-white">Signup</h2>
    <p className="mt-1 text-sm text-neutral-400">Set up your account in seconds.</p>

    <div className="mt-6 space-y-4">
      <input
      name="name"
      placeholder="Name"
      onChange={handleChange}
      className="w-full rounded-lg border border-white/20 bg-black/50 px-3 py-2 text-sm text-white outline-none transition focus:border-white/50"
      required
      />
      <input
      name="email"
      type="email"
      placeholder="Email"
      onChange={handleChange}
      className="w-full rounded-lg border border-white/20 bg-black/50 px-3 py-2 text-sm text-white outline-none transition focus:border-white/50"
      required
      />
      <input
      name="password"
      type="password"
      placeholder="Password"
      onChange={handleChange}
      className="w-full rounded-lg border border-white/20 bg-black/50 px-3 py-2 text-sm text-white outline-none transition focus:border-white/50"
      required
      />
    </div>

    <button
      type="submit"
	  className="mt-6 w-full rounded-lg border border-blue-500 bg-blue-500 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-600"
    >
      Signup
    </button>

    <p className="mt-4 text-center text-sm text-neutral-300">
      Already have an account?{" "}
      <Link to="/login" className="font-medium text-white hover:underline">
      Login
      </Link>
    </p>
    </form>
  </div>
  );
}

export default Signup;