import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/70">
    <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-10 text-sm text-neutral-300 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
      <p className="text-base font-semibold text-white">STOCKIFY</p>
          <p className="mt-2 leading-6 text-neutral-400">
            Professional stock tracking platform for discovery, portfolio management, and transaction insights.
          </p>
        </div>

        <div>
          <p className="text-base font-semibold text-white">Contact Details</p>
          <p className="mt-2">Name: Angad Rahangdale</p>
          <p>Email: angadkumaar82@gmail.com</p>
          <p>Address: 14411 phagwara, lpu</p>
        </div>

        <div>
          <p className="text-base font-semibold text-white">Website Info</p>
          <div className="mt-2 flex items-center gap-4">
            <Link to="/about" className="transition hover:text-white">About</Link>
            <Link to="/contact" className="transition hover:text-white">Contact</Link>
          </div>
          <p className="mt-2 leading-6 text-neutral-400">
          © {new Date().getFullYear()} STOCKIFY. Built for structured investing with a clean user experience.
          </p>
        </div>

        <div>
          <p className="text-base font-semibold text-white">Platform</p>
          <p className="mt-2 text-neutral-400">Features: Stock Search, Portfolio, Transactions, Settings</p>
          <p className="mt-1 text-neutral-400">Support Queries are stored securely for owner follow-up replies.</p>
          <p className="mt-1 text-neutral-400">Designed for clear decision-making and long-term investing discipline.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
