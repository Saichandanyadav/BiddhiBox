import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import GenrePage from "./pages/GenrePage";
import HomePage from "./pages/HomePage";
import QuestionPage from "./pages/QuestionPage";
import ReviewPage from "./pages/ReviewPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/genres" element={<GenrePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/quiz" element={<QuestionPage />} />
        <Route path="/review" element={<ReviewPage />} />
      </Routes>
    </Router>
  );
}

export default App;
