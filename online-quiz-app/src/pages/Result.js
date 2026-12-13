import { useEffect, useState } from "react";
import { Navigate, useNavigate, Link } from "react-router-dom";
import Button from "../components/Button";
import ScoreRing from "../components/ScoreRing";
import Confetti from "../components/Confetti";
import ReviewList from "../components/ReviewList";
import useCountUp from "../hooks/useCountUp";
import { computeScore, readBest, saveBest } from "../utils/helpers";

const verdict = (p) =>
  p >= 90 ? "Outstanding!" : p >= 70 ? "Great job!" : p >= 50 ? "Not bad. Keep going!" : "Keep practising. You've got this!";

export default function Result({ session, answers, onRetry }) {
  const navigate = useNavigate();
  const [showAll, setShowAll] = useState(false);

  const total = session ? session.questions.length : 0;
  const score = session && answers ? computeScore(session.questions, answers) : 0;
  const percent = total ? Math.round((score / total) * 100) : 0;
  const animated = useCountUp(percent);

  // Read the previous best once, before saving the new one.
  const [prevBest] = useState(() => (session ? readBest(session.category) : null));
  useEffect(() => {
    if (session && answers) saveBest(session.category, percent);
  }, [session, answers, percent]);

  if (!session || !answers) return <Navigate to="/" replace />;

  const isNewBest = percent > 0 && (prevBest === null || percent > prevBest);

  // pair each question with its answer, then filter to mistakes unless "show all"
  const reviewItems = session.questions
    .map((q, i) => ({ q, a: answers[i], number: i + 1 }))
    .filter(({ q, a }) => showAll || a.selected !== q.answer);

  const retry = () => {
    onRetry(session.name, session.category);
    navigate("/quiz");
  };

  return (
    <div className="container">
      {percent >= 60 && <Confetti />}

      <section className="panel result-card">
        <p className="muted">{session.name}, here's how you did in {session.category}</p>
        <ScoreRing percent={percent} label={`${animated}%`} />
        <h1 className="result-title">{verdict(percent)}</h1>
        {isNewBest && <span className="badge">New personal best!</span>}

        <div className="stats">
          <div><strong>{score}</strong><span>Correct</span></div>
          <div><strong>{total - score}</strong><span>Missed</span></div>
          <div><strong>{total}</strong><span>Total</span></div>
        </div>

        <div className="result-actions">
          <Button onClick={retry}>Play again</Button>
          <Link to="/" className="btn btn-secondary">New topic</Link>
        </div>
      </section>

      <section className="stack">
        <div className="review-head">
          <h2>{showAll ? "All answers" : "Review your mistakes"}</h2>
          <button className="link-btn" onClick={() => setShowAll((v) => !v)}>
            {showAll ? "Show mistakes only" : "Show all answers"}
          </button>
        </div>
        <ReviewList items={reviewItems} />
      </section>
    </div>
  );
}
