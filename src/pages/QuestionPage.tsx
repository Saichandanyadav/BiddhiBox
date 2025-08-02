import ThemeToggle from "@/components/ThemeToggle";
import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

interface Question {
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
}

const categoryMap: Record<string, number> = {
  General: 9,
  Technology: 18,
  Film: 11,
  Science: 17,
  History: 23,
  Geography: 22,
  "Current Affairs": 24,
};

const QuestionPage: React.FC = () => {
  const navigate = useNavigate();
  const genre = localStorage.getItem("selectedGenre") || "General";
  const difficulty = localStorage.getItem("selectedDifficulty") || "easy";
  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([]);
  const [score, setScore] = useState(() => Number(localStorage.getItem("score")) || 0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [loading, setLoading] = useState(true);
  const [options, setOptions] = useState<string[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const categoryID = categoryMap[genre] || 9;

  const fetchWithRetry = async (url: string, retries = 3, delay = 1000): Promise<any> => {
    for (let i = 0; i < retries; i++) {
      const res = await fetch(url);
      if (res.status === 429) await new Promise(r => setTimeout(r, delay * (i + 1)));
      else return res.json();
    }
    return null;
  };

  useEffect(() => {
    const localKey = `quiz_${categoryID}_${difficulty}`;
    const cached = localStorage.getItem(localKey);
    if (cached) {
      setQuestions(JSON.parse(cached));
      setLoading(false);
      return;
    }
    const url = `https://opentdb.com/api.php?amount=10&category=${categoryID}&difficulty=${difficulty}&type=multiple`;
    fetchWithRetry(url).then(data => {
      if (data && data.response_code === 0) {
        setQuestions(data.results);
        localStorage.setItem(localKey, JSON.stringify(data.results));
      } else {
        alert("Unable to fetch questions. Try again later.");
        navigate("/");
      }
      setLoading(false);
    });
  }, [categoryID, difficulty, navigate]);

  useEffect(() => {
    if (!loading && questions.length > 0) resetTimer();
    return () => clearTimer();
  }, [index, loading]);

  useEffect(() => {
    if (!loading && questions.length > 0) {
      const all = [...questions[index].incorrect_answers, questions[index].correct_answer];
      setOptions(shuffleArray(all));
    }
  }, [index, loading, questions]);

  const clearTimer = () => { if (timerRef.current) clearInterval(timerRef.current); };

  const resetTimer = () => {
    clearTimer();
    setTimeLeft(15);
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev === 1) {
          clearTimer();
          next();
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleSelect = (o: string) => {
    if (selected) return;
    setSelected(o);
    setSelectedAnswers(prev => {
      const updated = [...prev];
      updated[index] = o;
      return updated;
    });
    if (o === questions[index].correct_answer) {
      const ns = score + 1;
      setScore(ns);
      localStorage.setItem("score", ns.toString());
    }
  };

  const next = () => {
    clearTimer();
    setSelected(null);
    if (index + 1 < questions.length) setIndex(i => i + 1);
    else {
      const reviewData = questions.map((q, i) => ({
        question: decode(q.question),
        selected: selectedAnswers[i] || "No Answer",
        correct: decode(q.correct_answer),
      }));
      const arr = JSON.parse(localStorage.getItem("leaderboard") || "[]") as number[];
      arr.push(score);
      localStorage.setItem("leaderboard", JSON.stringify(arr));
      localStorage.setItem("quiz_answers", JSON.stringify(reviewData));
      navigate("/review");
    }
  };

  const decode = (s: string) => {
    const t = document.createElement("textarea");
    t.innerHTML = s;
    return t.value;
  };

  const shuffleArray = (arr: string[]) => [...arr].sort(() => Math.random() - 0.5);

  if (loading || questions.length === 0) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-br from-yellow-100 to-pink-200 dark:from-gray-900 dark:to-gray-800">
        <div className="flex flex-col items-center space-y-6 animate-pulse">
            <div className="w-16 h-16 border-8 border-t-transparent border-green-500 rounded-full animate-spin"></div>
            <p className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white tracking-wide">
            Loading Questions...
            </p>
            <div className="w-64 h-2 bg-gray-300 dark:bg-gray-700 rounded-full overflow-hidden relative">
            <div className="absolute top-0 left-0 h-full bg-green-400 animate-pulse w-1/2"></div>
            </div>
        </div>
    </div>
    );
  }

  const current = questions[index];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-indigo-200 dark:from-gray-800 dark:to-gray-900 px-4 py-8 text-center relative">
    <ThemeToggle />
      <button
        onClick={() => {
          clearTimer();
          localStorage.removeItem("score");
          navigate("/");
        }}
        className="absolute top-4 right-4 text-xl bg-red-100 hover:bg-red-200 dark:bg-red-600 dark:text-white px-3 py-1 rounded"
      >
        Home
      </button>

      <div className="max-w-2xl mx-auto p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md transition-all">
        <div className="flex justify-between text-sm mb-4 text-gray-500 dark:text-gray-300">
          <span>Q {index + 1} / {questions.length}</span>
          <span>Time Left: {timeLeft}s</span>
        </div>

        <div className="w-full h-2 bg-gray-200 rounded-full mb-6">
          <div className="h-full bg-purple-600 rounded-full transition-all duration-300" style={{ width: `${((index + 1) / questions.length) * 100}%` }} />
        </div>

        <h3 className="text-lg font-bold mb-6 text-gray-800 dark:text-white">{decode(current.question)}</h3>

        <div className="grid gap-4">
          {options.map((o, i) => (
            <button
              key={i}
              onClick={() => handleSelect(o)}
              disabled={!!selected}
              className={`w-full text-left px-4 py-3 rounded-md border text-md transition-all duration-200 ${
                selected
                  ? o === current.correct_answer
                    ? "bg-green-100 border-green-500 dark:bg-green-600 dark:text-white"
                    : o === selected
                      ? "bg-red-100 border-red-500 dark:bg-red-600 dark:text-white"
                      : "bg-gray-50 dark:bg-gray-700"
                  : "hover:bg-indigo-100 dark:hover:bg-gray-700"
              }`}
            >
              {decode(o)}
            </button>
          ))}
        </div>

        <button
          onClick={next}
          disabled={!selected}
          className="mt-6 w-full py-3 bg-purple-600 text-white rounded hover:bg-purple-700 disabled:opacity-50 transition-all"
        >
          {index + 1 < questions.length ? "Next Question" : "Finish Quiz"}
        </button>
      </div>
    </div>
  );
};

export default QuestionPage;
