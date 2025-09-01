// src/components/PackButton.jsx
import React from "react";

export default function PackButton({ name, price, odds, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-gradient-to-r from-yellow-400 to-orange-500 p-4 rounded-lg shadow-lg hover:scale-105 transition-transform"
    >
      <div>{name} Pack</div>
      <div>Price: {price} coins</div>
      <div className="text-sm text-gray-200">Odds: {odds}</div>
    </button>
  );
}
