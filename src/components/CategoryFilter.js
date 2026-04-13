import React from "react";

function formatCategoryLabel(category) {
  if (category === "people") return "people & pronouns";
  if (category === "numbers and counting") return "numbers & counting";
  if (category === "time and duration") return "time & duration";
  if (category === "daily life and home") return "daily life & home";
  return category;
}

export default function CategoryFilter({ categories, value, onChange }) {
  return (
    <label className="category">
      Category
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {formatCategoryLabel(cat)}
          </option>
        ))}
      </select>
    </label>
  );
}
