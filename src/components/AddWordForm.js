import React, { useState } from "react";

const INITIAL_FORM = {
  japanese: "",
  kanji: "",
  romaji: "",
  meaning: "",
  category: "people",
};

export default function AddWordForm({ categories, onAddWord }) {
  const [form, setForm] = useState(INITIAL_FORM);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.japanese || !form.romaji || !form.meaning) {
      return;
    }

    const newWord = {
      japanese: form.japanese.trim(),
      kanji: form.kanji.trim() || null,
      romaji: form.romaji.trim(),
      meaning: form.meaning.trim(),
      category: form.category,
    };

    onAddWord(newWord);
    setForm({ ...INITIAL_FORM, category: form.category });
  };

  return (
    <div className="card add-word">
      <h2>Add New Vocabulary</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <label>
            Japanese (Kana)
            <input
              name="japanese"
              value={form.japanese}
              onChange={handleChange}
              placeholder="わたし"
              required
            />
          </label>

          <label>
            Kanji (Optional)
            <input
              name="kanji"
              value={form.kanji}
              onChange={handleChange}
              placeholder="私"
            />
          </label>
        </div>

        <div className="form-row">
          <label>
            Romaji
            <input
              name="romaji"
              value={form.romaji}
              onChange={handleChange}
              placeholder="watashi"
              required
            />
          </label>

          <label>
            Meaning (English)
            <input
              name="meaning"
              value={form.meaning}
              onChange={handleChange}
              placeholder="I (formal)"
              required
            />
          </label>
        </div>

        <div className="form-row">
          <label>
            Category
            <select name="category" value={form.category} onChange={handleChange}>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </label>
        </div>

        <button type="submit" className="primary">
          Add Word
        </button>
      </form>
      <p className="hint">New words are saved to your browser automatically.</p>
    </div>
  );
}
