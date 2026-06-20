import React from "react";

export const Card = ({ children, onClick, color = "white", className = "" }) => {
  const colors = {
    white:
      "bg-white border-purple-100 border-2 hover:border-primary text-slate-700",
    purple:
      "bg-primary text-white border-primaryHover border-2 shadow-purple-300",
    blue: "bg-blue-500 text-white border-blue-600 border-2 shadow-blue-300",
    green:
      "bg-green-500 text-white border-green-600 border-2 shadow-green-300",
    pink: "bg-pink-500 text-white border-pink-600 border-2 shadow-pink-300",
  };

  const borderBottomColors = {
    white: "border-b-purple-200",
    purple: "border-b-[#7c3aed]",
    blue: "border-b-blue-700",
    green: "border-b-green-700",
    pink: "border-b-pink-700",
  };

  return (
    <div
      onClick={onClick}
      className={`game-card ${colors[color]} ${borderBottomColors[color]} rounded-3xl p-6 cursor-pointer relative overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
