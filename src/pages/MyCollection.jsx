// src/pages/MyCollection.jsx
import React from "react";

export default function MyCollection({ collection }) {
  // Count duplicates
  const playerCount = {};
  collection.forEach((p) => {
    const key = p.name;
    playerCount[key] = (playerCount[key] || 0) + 1;
  });

  // Create unique players with count
  const uniquePlayers = Object.keys(playerCount).map((name) => {
    const player = collection.find((p) => p.name === name);
    return { ...player, count: playerCount[name] };
  });

  return (
    <div className="p-6 min-h-screen bg-gray-800 text-white">
      <h2 className="text-2xl font-bold mb-6">📂 My Player Collection</h2>
      {uniquePlayers.length === 0 ? (
        <p className="text-gray-400">No players collected yet. Open some packs!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {uniquePlayers.map((player, index) => (
            <div
              key={index}
              className={`bg-white/10 backdrop-blur-md rounded-2xl shadow-lg p-4 text-center border-4 ${
                player.rarity === "Legend"
                  ? "border-yellow-400 glow-animation"
                  : "border-gray-400"
              }`}
            >
              <h3 className="font-bold text-lg">{player.name}</h3>
              <p className="text-yellow-300">{player.role}</p>
              <p>⭐ {player.rating}</p>
              <p className="italic text-sm">{player.country}</p>
              <p className="font-bold">{player.rarity}</p>
              {player.count > 1 && <p className="text-sm text-gray-300">x{player.count}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
