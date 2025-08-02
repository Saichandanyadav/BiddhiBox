import ThemeToggle from "@/components/ThemeToggle";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const genre = localStorage.getItem("selectedGenre");
  const difficulty = localStorage.getItem("selectedDifficulty");
  const [scores, setScores] = useState<number[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("leaderboard");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && typeof parsed[0] === "number") {
          setScores(parsed);
        }
      } catch (e) {
        console.log(e);
      }
    }
  }, []);

  const goQuiz = () => navigate("/quiz");
  const clearLeaderboard = () => {
    localStorage.removeItem("leaderboard");
    setScores([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 to-pink-200 dark:from-gray-900 dark:to-gray-800 flex flex-col items-center justify-center p-6 animate-fadeInSlow">
      <ThemeToggle />
      <div className="max-w-xl w-full bg-white dark:bg-gray-900 shadow-2xl rounded-2xl p-8 text-center space-y-8 border border-gray-300 dark:border-gray-700 animate-slideUp">
        <div className="animate-bounce-slow">
          <h2 className="text-3xl font-extrabold text-gray-800 dark:text-white mb-2 tracking-wide drop-shadow-lg">Ready to Begin?</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Genre: <span className="font-bold text-purple-600 dark:text-purple-300">{genre}</span> | Difficulty: <span className="font-bold text-red-600 dark:text-red-300">{difficulty}</span>
          </p>
        </div>
        <button
          onClick={goQuiz}
          className="bg-gradient-to-r from-green-400 to-green-600 text-white px-8 py-3 text-lg font-semibold rounded-lg shadow-lg hover:scale-105 transition-transform duration-300 ease-in-out animate-pulse-slow"
        >
          🚀 Start Quiz
        </button>
        <div className="text-left">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-semibold text-gray-700 dark:text-gray-200 animate-slideFade">🏆 Leaderboard (Top 5)</h3>
            {scores.length > 0 && (
              <button
                onClick={clearLeaderboard}
                className="text-sm text-red-600 hover:underline dark:text-red-400 transition"
              >
                Clear
              </button>
            )}
          </div>
          <ul className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 space-y-2 max-h-64 overflow-y-auto animate-fadeInList">
            {scores
              .slice()
              .sort((a, b) => b - a)
              .slice(0, 5)
              .map((s, i) => (
                <li
                  key={i}
                  className="text-gray-800 dark:text-white font-medium flex justify-between px-3 py-2 bg-white dark:bg-gray-700 rounded shadow animate-slideItem"
                >
                  <span>#{i + 1}</span>
                  <span>{s} points</span>
                </li>
              ))}
            {scores.length === 0 && (
              <li className="text-gray-500 dark:text-gray-400 italic text-center animate-fadeInSlow">No scores yet</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
