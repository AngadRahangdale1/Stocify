import { useEffect, useState } from "react";
import { getPortfolio, sellStock, getLiveQuotes } from "../services/stockService";

const Portfolio = () => {
  const [portfolio, setPortfolio] = useState([]);
  const [livePrices, setLivePrices] = useState({});

  useEffect(() => {
    let cancelled = false;

    getPortfolio()
      .then(({ data }) => {
        if (!cancelled) {
          setPortfolio(data);
        }
      })
      .catch((error) => {
        console.log(error);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (portfolio.length === 0) return;

    let cancelled = false;
    const symbols = portfolio.map((item) => item.stock.symbol).join(",");

    const loadLivePrices = async () => {
      try {
        const { data } = await getLiveQuotes(symbols);
        if (!cancelled) {
          setLivePrices(data);
        }
      } catch (error) {
        console.log(error);
      }
    };

    loadLivePrices();

    const interval = setInterval(() => {
      loadLivePrices();
    }, 30000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [portfolio]);

  const totalInvestment = portfolio.reduce(
    (acc, item) => acc + item.quantity * item.buyPrice,
    0
  );

  const totalProfitLoss = portfolio.reduce((acc, item) => {
    const currentPrice =
      Number(livePrices[item.stock.symbol]?.close) ||
      item.stock.price;

    const currentValue = currentPrice * item.quantity;
    const investedValue = item.buyPrice * item.quantity;

    return acc + (currentValue - investedValue);
  }, 0);

  const handleSell = async (stockId) => {
    try {
      await sellStock({
        stockId,
        quantity: 1,
      });

      alert("Stock sold successfully");
      const { data } = await getPortfolio();
      setPortfolio(data);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="w-full">
    <div className="ui-panel shine-line card-3d mb-6 p-6">
      <h2 className="text-2xl font-bold text-white">My Portfolio</h2>
      <p className="mt-1 text-sm text-neutral-300">
            Live prices refresh every 30 seconds.
          </p>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2">
      <div className="ui-panel card-3d p-5">
      <p className="text-sm text-neutral-300">Total Investment</p>
      <p className="mt-1 text-2xl font-semibold text-white">
              ${totalInvestment.toFixed(2)}
            </p>
          </div>
      <div className="ui-panel card-3d p-5">
      <p className="text-sm text-neutral-300">Total Profit / Loss</p>
            <p
              className={`mt-1 text-2xl font-semibold ${
        totalProfitLoss >= 0 ? "text-green-500" : "text-red-500"
              }`}
            >
              ${totalProfitLoss.toFixed(2)}
            </p>
          </div>
        </div>

        {portfolio.length === 0 ? (
      <div className="ui-panel border-dashed p-8 text-center text-neutral-300">
            No holdings yet.
          </div>
        ) : (
          <div className="space-y-4">
            {portfolio.map((item) => {
        const currentPrice =
          Number(livePrices[item.stock.symbol]?.close) ||
          item.stock.price;

        const currentValue = currentPrice * item.quantity;
        const investedValue = item.buyPrice * item.quantity;
        const profitLoss = currentValue - investedValue;

              return (
                <div
                  key={item._id}
                className="ui-panel card-3d p-5"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                  <h3 className="text-lg font-semibold text-white">
                        {item.stock.symbol}
                      </h3>
                  <p className="mt-1 text-sm text-neutral-300">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <button
                      onClick={() => handleSell(item.stock._id)}
                      className="inline-flex items-center justify-center rounded-md border border-blue-500 bg-blue-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-600"
                    >
                      Sell 1
                    </button>
                  </div>

                  <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
                <p className="text-neutral-300">Buy Price: ${item.buyPrice}</p>
                <p className="text-neutral-300">Current Price: ${currentPrice}</p>
                    <p
                      className={`font-medium ${
                      profitLoss >= 0 ? "text-green-500" : "text-red-500"
                      }`}
                    >
                      Profit / Loss: ${profitLoss.toFixed(2)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;
