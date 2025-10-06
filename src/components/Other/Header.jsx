import React from "react";

export const Header = () => {
  return (
    <div className="flex  items-center justify-between bg-gray-700 px-8 py-6 shadow-md rounded-b-xl">
      {/* Left side */}
      <h1 className="text-3xl font-bold text-white leading-snug">
        Hello <br /> <span className="text-yellow-300">Sandeep 👋</span>
      </h1>

      {/* Right side */}
     <button className="bg-rose-500 hover:bg-rose-600 text-white font-semibold px-8 py-3 text-lg rounded-md shadow-lg transition">
        Log Out
      </button>
    </div>
  );
};
