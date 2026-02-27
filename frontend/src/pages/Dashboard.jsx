import { Link } from "react-router-dom";

const cards = [
  {
    title: "Explore Stocks",
    description: "Search and buy from available stocks.",
    to: "/stocks",
  },
  {
    title: "My Portfolio",
    description: "Track live value and your P/L.",
    to: "/portfolio",
  },
  {
    title: "Transactions",
    description: "Review your buy and sell history.",
    to: "/transactions",
  },
];

function Dashboard() {
  let userName = "Investor";
  try {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    userName = user?.name || "Investor";
  } catch {
    userName = "Investor";
  }

  return (
    <div className="space-y-6">
      <section className="ui-panel shine-line card-3d p-7">
        <h1 className="text-3xl font-bold text-white">Welcome, {userName}</h1>
        <p className="mt-2 text-sm text-neutral-300">
          Manage your stocks, portfolio, and transactions from one place.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.title}
            to={card.to}
            className="ui-panel card-3d p-5"
          >
            <h2 className="text-lg font-semibold text-white">{card.title}</h2>
            <p className="mt-2 text-sm text-neutral-300">{card.description}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}

export default Dashboard;