import React, { useEffect, useMemo, useState } from "react";
import Quiz from "./components/Quiz";
import LearningPage from "./components/LearningPage";
import CategoryFilter from "./components/CategoryFilter";
import vocabData from "./data/vocab.json";
import "./App.css";

const STORAGE_KEY = "jlpt_n5_custom_words";
const LEARNING_CATEGORIES = [
  "people",
  "numbers and counting",
  "time and duration",
  "daily life and home",
];
const FILTER_CATEGORIES = ["all", ...LEARNING_CATEGORIES];

export default function App() {
  const [customWords, setCustomWords] = useState([]);
  const [showKanji, setShowKanji] = useState(false);
  const [page, setPage] = useState("quiz");
  const [quizMode, setQuizMode] = useState("meaning");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Load custom words from localStorage once on mount.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setCustomWords(parsed);
        }
      }
    } catch (err) {
      console.warn("Failed to load saved words", err);
    }
  }, []);

  // Combine base vocab with user-added vocab.
  const allWords = useMemo(() => {
    return [...vocabData, ...customWords];
  }, [customWords]);

  const handleAddWord = (newWord) => {
    const next = [...customWords, newWord];
    setCustomWords(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const toggleKanji = () => {
    setShowKanji((prev) => (prev ? false : true));
  };

  const toggleQuizMode = () => {
    setQuizMode((prev) => (prev === "meaning" ? "reverse" : "meaning"));
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>JLPT N5 Vocabulary Quiz</h1>
        <p>Practice meanings and choose the correct Japanese word.</p>
        <div className="nav">
          <button
            className={page === "quiz" ? "nav-button active" : "nav-button"}
            onClick={() => setPage("quiz")}
            type="button"
          >
            Quiz
          </button>
          <button
            className={page === "learning" ? "nav-button active" : "nav-button"}
            onClick={() => setPage("learning")}
            type="button"
          >
            Learning Page
          </button>
        </div>
      </header>

      {page === "quiz" ? (
        <>
          <div className="controls">
            <CategoryFilter
              categories={FILTER_CATEGORIES}
              value={selectedCategory}
              onChange={setSelectedCategory}
            />
            <button className="toggle" onClick={toggleKanji}>
              {showKanji ? "Show Kana Only" : "Show Kanji + Kana"}
            </button>
            <button className="toggle" onClick={toggleQuizMode}>
              {quizMode === "reverse" ? "Normal Quiz" : "Reverse Quiz"}
            </button>
          </div>

          <Quiz
            words={allWords}
            category={selectedCategory}
            showKanji={showKanji}
            quizMode={quizMode}
          />
        </>
      ) : (
        <LearningPage
          categories={LEARNING_CATEGORIES}
          filterCategories={FILTER_CATEGORIES}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          onAddWord={handleAddWord}
        />
      )}
    </div>
  );
}
