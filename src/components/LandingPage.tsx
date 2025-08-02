import React from "react";
import { useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex flex-col justify-center items-center h-screen bg-gradient-to-br from-blue-100 to-purple-200 dark:from-gray-900 dark:to-gray-800 text-center px-4 overflow-hidden">
      <ThemeToggle />

      <div className="mb-10 relative z-10">
        <div className="relative group inline-block">
          <div className="text-[90px] font-black text-purple-700 dark:text-purple-300 animate-bounce tracking-widest drop-shadow-xl transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-400 animate-shimmer">
              BB
            </span>
          </div>
          <div className="absolute inset-0 rounded-full animate-pulse bg-purple-500 opacity-10 blur-2xl"></div>
        </div>

        <h1 className="text-5xl font-extrabold text-gray-800 dark:text-white mt-4">
          BuddhiBox
        </h1>

        <p className="text-xl text-gray-600 dark:text-gray-300 mt-2 font-mono inline-block animate-typewriter border-r-4 border-gray-600 pr-2 whitespace-nowrap overflow-hidden">
          “Unbox Your Intellect.”
        </p>
      </div>

      <button
        onClick={() => navigate("/genres")}
        className="relative z-10 mt-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-10 py-4 rounded-full text-lg font-semibold shadow-xl transition-all duration-300 transform hover:scale-110 hover:rotate-1"
      >
        Start Exploring
      </button>

      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute w-20 h-20 border-4 border-purple-400 rounded-full top-10 left-10 animate-ping opacity-20"></div>
        <div className="absolute w-24 h-24 border-4 border-blue-400 rounded-full bottom-20 right-20 animate-pulse opacity-30"></div>
        <div className="absolute w-16 h-16 border-4 border-pink-400 rounded-full top-1/2 left-[5%] animate-spin opacity-20"></div>

        <div className="absolute w-12 h-12 bg-purple-300 rounded-full top-[30%] left-[15%] animate-float1"></div>
        <div className="absolute w-14 h-14 bg-pink-400 rounded-full top-[60%] left-[80%] animate-float2"></div>
        <div className="absolute w-10 h-10 bg-blue-400 rounded-full top-[80%] left-[30%] animate-float3"></div>

        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className={`absolute w-1 h-1 rounded-full bg-white opacity-10 animate-sparkle`}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default LandingPage;
