import { useEffect, useRef, useState } from "react";
import { buyStock, getStocks, searchStock } from "../services/stockService";
import SearchBar from "../components/SearchBar";

const Stocks = () => {
	const [stocks, setStocks] = useState([]);
	const [query, setQuery] = useState("");
	const [loading, setLoading] = useState(true);
	const hasInitialized = useRef(false);

	const fetchStocks = async () => {
		try {
			setLoading(true);

			const { data } = await getStocks();
			setStocks(Array.isArray(data) ? data : []);
		} catch (error) {
			console.log(error);
			setStocks([]);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchStocks();
	}, []);

	const runSearch = async (searchQuery) => {
		try {
			setLoading(true);

			if (!searchQuery.trim()) {
				await fetchStocks();
				return;
			}

			const { data } = await searchStock(searchQuery.trim());
			setStocks(Array.isArray(data) ? data : []);
		} catch (error) {
			console.log(error);
			setStocks([]);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		if (!hasInitialized.current) {
			hasInitialized.current = true;
			return;
		}

		const debounceTimer = setTimeout(() => {
			runSearch(query);
		}, 400);

		return () => clearTimeout(debounceTimer);
	}, [query]);

	const handleBuy = async (stockId) => {
		try {
			await buyStock({ stockId, quantity: 1 });
			alert("Stock purchased successfully!");
		} catch (error) {
			alert(error.response?.data?.message || "Error buying stock");
		}
	};

	return (
		<div className="space-y-6">
			<section className="ui-panel shine-line card-3d p-6">
				<h2 className="text-2xl font-bold text-white">Stocks</h2>
				<p className="mt-1 text-sm text-neutral-300">Browse and buy stocks.</p>

				<SearchBar
					value={query}
					onChange={(event) => setQuery(event.target.value)}
				/>
			</section>

			{loading ? (
				<div className="ui-panel p-6 text-sm text-neutral-300">
					Loading stocks...
				</div>
			) : stocks.length === 0 ? (
				<div className="ui-panel border-dashed p-8 text-center text-neutral-300">
					No stocks found.
				</div>
			) : (
				<section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{stocks.map((stock) => (
						<article
							key={stock._id || stock.symbol}
							className="ui-panel card-3d p-5"
						>
							<h3 className="text-lg font-semibold text-white">{stock.symbol}</h3>
							<p className="mt-1 text-sm text-neutral-300">{stock.name}</p>
							<p className="mt-3 text-base font-medium text-neutral-100">
								{typeof stock.price === "number" ? `$${stock.price}` : "Price unavailable"}
							</p>

							<button
								onClick={() => handleBuy(stock._id)}
								disabled={!stock._id}
								className={`mt-4 w-full rounded-md border px-4 py-2 text-sm font-medium transition ${
									stock._id
										? "border-blue-500 bg-blue-500 text-white hover:bg-blue-600"
										: "cursor-not-allowed border-slate-500/40 bg-slate-700 text-slate-300"
								}`}
							>
								{stock._id ? "Buy 1" : "Not tradable"}
							</button>
						</article>
					))}
				</section>
			)}
		</div>
	);
};

export default Stocks;
