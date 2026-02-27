import { useEffect, useState } from "react";
import { getTransactions } from "../services/stockService";

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await getTransactions();
        setTransactions(Array.isArray(data) ? data : []);
      } catch (error) {
        console.log(error);
        setTransactions([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      <section className="ui-panel shine-line card-3d p-6">
      <h2 className="text-2xl font-bold text-white">Transaction History</h2>
      <p className="mt-1 text-sm text-neutral-300">Your recent activity appears below.</p>
      </section>

      {loading ? (
      <div className="ui-panel p-6 text-sm text-neutral-300">
          Loading transactions...
        </div>
      ) : transactions.length === 0 ? (
      <div className="ui-panel border-dashed p-8 text-center text-neutral-300">
          No transactions found.
        </div>
      ) : (
        <section className="space-y-3">
          {transactions.map((txn) => (
            <article
              key={txn._id}
          className="ui-panel card-3d p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold text-white">
                  {txn.type} - {txn.symbol}
                </p>
                <span
      className={`rounded-full border px-2.5 py-1 text-xs font-medium ${
        txn.type === "SELL"
        ? "border-red-400/50 bg-red-500/10 text-red-400"
        : "border-green-400/50 bg-green-500/10 text-green-400"
      }`}
                >
                  {txn.type}
                </span>
              </div>

          <div className="mt-2 grid gap-2 text-sm text-neutral-300 sm:grid-cols-3">
                <p>Price: ${txn.price}</p>
                <p>Quantity: {txn.quantity}</p>
                <p>{new Date(txn.createdAt).toLocaleString()}</p>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
};

export default Transactions;