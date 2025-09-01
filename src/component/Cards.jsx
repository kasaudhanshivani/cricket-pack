import React from "react";

export default function Card({ player }) {
  const tierColors = {
    Common: "border-gray-400",
    Rare: "border-blue-400",
    Epic: "border-purple-500",
    Legend: "border-yellow-400",
  };

  return (
    <div
      className={`w-40 h-60 bg-white/20 backdrop-blur-md border-4 ${tierColors[player.tier]} rounded-xl p-2 flex flex-col items-center justify-between shadow-lg`}
    >
      <img
        src={player.photo}
        alt={player.name}
        className="w-24 h-24 rounded-full object-cover mt-2"
      />
      <h3 className="text-lg font-bold">{player.name}</h3>
      <p>{player.role} - {player.team}</p>
      <p>Rating: {player.rating}</p>
    </div>
  );
}
