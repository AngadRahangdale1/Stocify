import React from 'react'
import { buyStock } from "../services/stockService";
function StockCard({ stock }) {

const handleBuy = async () => {
  try {
    await buyStock({
      stockId: stock._id,
      quantity: 1,
    });

    alert("Stock purchased successfully!");
  } catch {
    alert("Error buying stock");
  }
};

  return (
    <div className="stock-card">
      <h3>{stock.name}</h3>
      <p>Price: ${stock.price}</p>
      <button onClick={handleBuy}>Buy Stock</button>
    </div>
  )
}

export default StockCard