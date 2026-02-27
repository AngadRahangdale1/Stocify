import API from "./api";

export const buyStock = (data) =>
  API.post("/portfolio/buy", data);

export const sellStock = (data) =>
  API.post("/stocks/sell", data);

export const getPortfolio = () =>
  API.get("/portfolio");

export const getTransactions = () =>
  API.get("/transactions");

export const getStocks = () =>
  API.get("/stocks");

export const searchStock = (query) =>
  API.get(`/stocks/search?q=${encodeURIComponent(query)}`);

export const getLiveQuotes = (symbols) =>
  API.get(`/market/quotes?symbols=${symbols}`);