import React, { useEffect, useMemo, useState } from "react";
import QuestionCard from "./QuestionCard";

// Simple array shuffle (Fisher-Yates).
function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getRandomItems(pool, count) {
  const shuffled = shuffleArray(pool);
  return shuffled.slice(0, count);
}

function formatWord(word, showKanji) {
  if (word == null) return "";
  if (showKanji && word.kanji) {
    return word.kanji + " (" + word.japanese + ")";
  }
  return word.japanese;
}

export default function Quiz({ words, category, showKanji, quizMode }) {
  const [questionOrder, setQuestionOrder] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [options, setOptions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);

  const isReverse = quizMode === "reverse";

  // Filter the words by category.
  const filteredWords = useMemo(() => {
    if (category === "all") return words;
    return words.filter((w) => w.category === category);
  }, [words, category]);

  // Create a shuffled question order whenever the list changes.
  useEffect(() => {
    const order = shuffleArray(filteredWords.map((_, idx) => idx));
    setQuestionOrder(order);
    setCurrentIndex(0);
    setOptions([]);
    setSelected(null);
    setIsCorrect(null);
    setScore(0);
    setAnswered(0);
  }, [filteredWords]);

  const currentWord =
    filteredWords.length > 0 ? filteredWords[questionOrder[currentIndex]] : null;

  // Build multiple-choice options for the current question.
  useEffect(() => {
    if (currentWord == null) return;

    const pool = filteredWords.length >= 4 ? filteredWords : words;
    const distractors = pool.filter((w) =>
      w === currentWord ? false : true
    );
    const randomDistractors = getRandomItems(distractors, 3);
    const mixed = shuffleArray([currentWord, ...randomDistractors]);

    setOptions(mixed);
  }, [currentWord, filteredWords, words]);

  const handleSelect = (option) => {
    if (selected) return;

    const correct = option === currentWord;
    setSelected(option);
    setIsCorrect(correct);
    setAnswered((prev) => prev + 1);

    if (correct) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentWord == null) return;

    setSelected(null);
    setIsCorrect(null);

    // Move to next question; reshuffle if we reached the end.
    if (currentIndex + 1 >= questionOrder.length) {
      const order = shuffleArray(filteredWords.map((_, idx) => idx));
      setQuestionOrder(order);
      setCurrentIndex(0);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  if (filteredWords.length === 0) {
    return (
      <div className="card">
        <h2>No words in this category yet</h2>
        <p>Add some vocabulary or choose another category.</p>
      </div>
    );
  }

  const questionText = currentWord
    ? isReverse
      ? formatWord(currentWord, showKanji)
      : currentWord.meaning
    : "";

  return (
    <div className="quiz">
      <div className="score">
        Completed: {answered} / {filteredWords.length}
      </div>

      <QuestionCard
        question={questionText}
        options={options}
        onSelect={handleSelect}
        selected={selected}
        isCorrect={isCorrect}
        correctWord={currentWord}
        showKanji={showKanji}
        optionVariant={isReverse ? "meaning" : "word"}
      />

      <button
        className="next"
        onClick={handleNext}
        disabled={selected == null}
      >
        Next Question
      </button>
    </div>
  );
}
