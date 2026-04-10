import React from "react";

function formatWord(word, showKanji) {
  if (word == null) return "";
  if (showKanji && word.kanji) {
    return word.kanji + " (" + word.japanese + ")";
  }
  return word.japanese;
}

export default function QuestionCard({
  question,
  options,
  onSelect,
  selected,
  isCorrect,
  correctWord,
  showKanji,
  optionVariant = "word",
}) {
  return (
    <div className="card">
      <h2 className="question">{question}</h2>

      <div className="options">
        {options.map((option) => {
          const isSelected = selected === option;
          const isAnswer = option === correctWord;

          let className = "option";
          if (selected && isAnswer) className += " correct";
          if (selected && isSelected && isAnswer === false) {
            className += " wrong";
          }

          const label =
            optionVariant === "meaning"
              ? option.meaning
              : formatWord(option, showKanji);

          return (
            <button
              key={option.japanese + "-" + option.meaning}
              className={className}
              onClick={() => onSelect(option)}
              disabled={Boolean(selected)}
            >
              {label}
            </button>
          );
        })}
      </div>

      {selected && (
        <div className={isCorrect ? "feedback correct" : "feedback wrong"}>
          {isCorrect ? "Correct" : "Incorrect"}
        </div>
      )}
    </div>
  );
}
