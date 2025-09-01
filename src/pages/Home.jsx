import React from "react";

const Home = ({ addToCollection }) => {
  return (
    <div className="flex flex-col items-center mt-10">
      <h2 className="text-3xl font-bold mb-6">🎴 Open a Pack</h2>
      <p className="text-gray-300">
        Pack opening UI is inside <strong>App.jsx</strong> for animation & RNG.
      </p>
      <p className="text-gray-300 mt-2">
        Click the pack in App.jsx to open players and add to your collection.
      </p>
    </div>
  );
};

export default Home;
