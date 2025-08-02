import ThemeToggle from "@/components/ThemeToggle";
import React from "react";
import { useNavigate } from "react-router-dom";

type Answer = {
  question: string;
  selected: string;
  correct: string;
};

const ReviewPage: React.FC = () => {
  const navigate = useNavigate();
  const storedAnswers = localStorage.getItem("quiz_answers");
  const q: Answer[] = storedAnswers ? JSON.parse(storedAnswers) : [];
  const score = Number(localStorage.getItem("score")) || 0;
  const total = q.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 dark:from-gray-800 dark:to-gray-900 px-4 py-8 text-center animate-fade-in">
      <ThemeToggle />
      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 space-y-6 animate-scale-up">
        <h2 className="text-4xl font-bold text-purple-700 dark:text-purple-300 animate-bounce">
          Quiz Review
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Your Score: <span className="font-semibold">{score}/{total}</span>
        </p>
        <div className="space-y-6 text-left">
          {q.map((item, i) => (
            <div
              key={i}
              className="p-4 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 transition-all duration-500 ease-in-out hover:scale-[1.01] hover:shadow-md"
            >
              <p className="text-sm font-medium text-gray-800 dark:text-gray-100 mb-2">
                Q{i + 1}: {item.question}
              </p>
              <div className="pl-4">
                <p
                  className={`text-sm ${
                    item.selected === item.correct
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  Your Answer: {item.selected}
                </p>
                {item.selected !== item.correct && (
                  <p className="text-sm text-green-700">
                    Correct Answer: {item.correct}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={() => {
            localStorage.removeItem("score");
            localStorage.removeItem("quiz_answers");
            navigate("/");
          }}
          className="mt-6 px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition duration-300 transform hover:scale-105 active:scale-95"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default ReviewPage;
