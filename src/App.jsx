import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Confetti from "react-confetti";
import Navbar from  "./component/Navbar";
import MyCollection from  "./pages/MyCollection";
import Home from "./pages/home";
import Bronze from  "./pages/Bronze";
import Silver from  "./pages/Silver";
import Gold from  "./pages/Gold"

const players = [
  { name: "Virat Kohli", rarity: "Legend" },
  { name: "MS Dhoni", rarity: "Legend" },
  { name: "Sachin Tendulkar", rarity: "Legend" },
  { name: "Rohit Sharma", rarity: "Epic" },
  { name: "Jasprit Bumrah", rarity: "Epic" },
  { name: "Hardik Pandya", rarity: "Rare" },
  { name: "Shikhar Dhawan", rarity: "Rare" },
  { name: "Ravindra Jadeja", rarity: "Rare" },
  { name: "KL Rahul", rarity: "Common" },
  { name: "Yuzvendra Chahal", rarity: "Common" },
  { name: "Bhuvneshwar Kumar", rarity: "Common" },
  { name: "Rishabh Pant", rarity: "Common" },
];

const rarityColors = {
  Legend: "bg-yellow-400 border-yellow-600",
  Epic: "bg-purple-400 border-purple-600",
  Rare: "bg-blue-400 border-blue-600",
  Common: "bg-gray-300 border-gray-500",
};

function App() {
  const [pack, setPack] = useState([]);
  const [isOpening, setIsOpening] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [collection, setCollection] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("myCollection");
    if (saved) setCollection(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("myCollection", JSON.stringify(collection));
  }, [collection]);

  const openPack = () => {
    setIsOpening(true);
    setPack([]);
    setTimeout(() => {
      const newPack = Array.from({ length: 3 }, () => getRandomPlayer());
      setPack(newPack);
      setCollection((prev) => [...prev, ...newPack]);
      if (newPack.some((p) => p.rarity === "Legend")) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
      }
      setIsOpening(false);
    }, 2000);
  };

  const getRandomPlayer = () => {
    const rand = Math.random();
    if (rand < 0.05) return players.filter((p) => p.rarity === "Legend")[0];
    if (rand < 0.2) return players.filter((p) => p.rarity === "Epic")[0];
    if (rand < 0.5) return players.filter((p) => p.rarity === "Rare")[0];
    return players.filter((p) => p.rarity === "Common")[0];
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {showConfetti && <Confetti />}
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <div className="flex flex-col items-center justify-center py-10">
              <h1 className="text-4xl font-bold mb-6">Cricket Pack Opening 🎴</h1>
              <button
                onClick={openPack}
                disabled={isOpening}
                className="px-6 py-3 bg-green-500 text-white rounded-lg shadow-lg hover:bg-green-600 transition"
              >
                {isOpening ? "Opening..." : "Open Pack"}
              </button>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                {pack.map((player, idx) => (
                  <div
                    key={idx}
                    className={`p-6 rounded-xl border-4 shadow-lg transform transition duration-500 hover:scale-110 ${rarityColors[player.rarity]}`}
                  >
                    <h2 className="text-xl font-bold">{player.name}</h2>
                    <p className="italic">{player.rarity}</p>
                  </div>
                ))}
              </div>
            </div>
          }
        />
        <Route path="/collection" element={<MyCollection collection={collection} />} />
         <Route path="/" element={<h1 className="text-center text-2xl mt-4">Welcome to Card Pack Game 🎴</h1>} />
        <Route path="/bronze" element={<Bronze />} />
        <Route path="/silver" element={<Silver />} />
        <Route path="/gold" element={<Gold />} />
      </Routes>
    </div>
  );
}

export default App;
