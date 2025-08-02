import ThemeToggle from "@/components/ThemeToggle";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const genres = ["General", "Technology", "Film", "Science", "History", "Geography", "Current Affairs"];
const difficulties = ["easy", "medium", "hard"];

const GenrePage: React.FC = () => {
  const navigate = useNavigate();
  const [genre, setGenre] = useState(genres[0]);
  const [difficulty, setDifficulty] = useState(difficulties[0]);

  const handle = () => {
    localStorage.setItem("selectedGenre", genre);
    localStorage.setItem("selectedDifficulty", difficulty);
    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-200 dark:from-gray-800 dark:to-gray-900 flex flex-col items-center justify-center px-4 relative overflow-hidden">
      <ThemeToggle />
      
      <div className="absolute w-[30rem] h-[30rem] rounded-full bg-purple-300 opacity-20 animate-pulse blur-3xl top-[-5rem] left-[-10rem] dark:bg-purple-800"></div>
      <div className="absolute w-[25rem] h-[25rem] rounded-full bg-indigo-200 opacity-20 animate-ping blur-2xl bottom-[-5rem] right-[-5rem] dark:bg-indigo-700"></div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 w-full max-w-md text-center space-y-6 animate-fadeInUp">
        <h1 className="text-4xl font-extrabold text-purple-700 dark:text-purple-300 animate-bounce">🎯 Quiz Setup</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 animate-fadeIn delay-300">Choose your preferences to begin</p>

        <div className="text-left space-y-4 animate-fadeIn delay-500">
          <div className="transition-transform duration-300 hover:scale-105">
            <label className="block mb-1 text-sm font-semibold text-gray-600 dark:text-gray-300">Genre</label>
            <select value={genre} onChange={e => setGenre(e.target.value)} className="w-full p-3 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none">
              {genres.map(g => <option key={g}>{g}</option>)}
            </select>
          </div>

          <div className="transition-transform duration-300 hover:scale-105">
            <label className="block mb-1 text-sm font-semibold text-gray-600 dark:text-gray-300">Difficulty</label>
            <select value={difficulty} onChange={e => setDifficulty(e.target.value)} className="w-full p-3 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none">
              {difficulties.map(d => <option key={d}>{d}</option>)}
            </select>
          </div>
        </div>

        <button
          onClick={handle}
          className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-transform duration-300 hover:scale-105 animate-bounce-slow"
        >
          🚀 Start Quiz
        </button>
      </div>

      <style>
        {`
          .animate-fadeIn {
            animation: fadeIn 0.8s ease forwards;
            opacity: 0;
          }
          .animate-fadeInUp {
            animation: fadeInUp 0.9s ease forwards;
            opacity: 0;
          }
          .animate-bounce-slow {
            animation: bounce 3s infinite;
          }
          .delay-300 { animation-delay: 0.3s; }
          .delay-500 { animation-delay: 0.5s; }

          @keyframes fadeIn {
            to { opacity: 1; }
          }

          @keyframes fadeInUp {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
};

export default GenrePage;
