import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import React from "react";  
import PropTypes from "prop-types";


const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A28CFF"];

export const PortfolioChart = ({ portfolio }) => {

  // Convert portfolio into chart data format
  const data = portfolio.map((item) => ({
    name: item.stock.symbol,
    value: item.quantity * item.buyPrice,
  }));

  if (data.length === 0) {
    return <p>No portfolio data available</p>;
  }

  return (
    <div style={{ width: "100%", height: 400 }}>
      <h2>Portfolio Allocation</h2>

      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={120}
            fill="#8884d8"
            dataKey="value"
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

    