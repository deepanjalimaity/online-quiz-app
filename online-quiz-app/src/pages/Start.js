import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import questions, { CATEGORY_META } from "../data/questions";
import { readBest } from "../utils/helpers";

const TITLE = "QuizBlitz".split("");
// unique categories, derived from the data
const categories = [...new Set(questions.map((q) => q.category))];

export default function Start({ onStart }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [category, setCategory] = useState(categories[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onStart(name, category);
    navigate("/quiz");
  };

  return (
    <div className="container">
      <header className="hero">
        <h1 className="hero-title" aria-label="QuizBlitz">
          {TITLE.map((ch, i) => (
            <span key={i} style={{ animationDelay: `${i * 90}ms` }} aria-hidden="true">
              {ch}
            </span>
          ))}
        </h1>
        <p className="hero-sub">Pick a topic. Beat the clock. Climb your own leaderboard.</p>
      </header>

      <form className="panel stack" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Suraj" maxLength={20} />
        </div>

        <fieldset className="field">
          <legend>Choose a topic</legend>
          <div className="cat-grid">
            {categories.map((c, i) => {
              const total = questions.filter((q) => q.category === c).length;
              const best = readBest(c);
              return (
                <button
                  type="button"
                  key={c}
                  className={"cat-card" + (c === category ? " active" : "")}
                  style={{ animationDelay: `${300 + i * 100}ms` }}
                  onClick={() => setCategory(c)}
                  aria-pressed={c === category}
                >
                  <span className="cat-icon">{CATEGORY_META[c].icon}</span>
                  <strong>{c}</strong>
                  <span className="muted">{CATEGORY_META[c].blurb}</span>
                  <span className="cat-meta">
                    {total} questions{best !== null && ` · best ${best}%`}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <Button type="submit">Start quiz</Button>
      </form>
    </div>
  );
}
