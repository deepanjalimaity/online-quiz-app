import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import Question from "../components/Question";
import ProgressBar from "../components/ProgressBar";
import TimerRing from "../components/TimerRing";
import Button from "../components/Button";
import { computeScore } from "../utils/helpers";

const TIME_LIMIT = 20;

export default function Quiz({ session, onFinish }) {
  const navigate = useNavigate();
  const questions = session ? session.questions : [];

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]); // one entry per answered question
  const [selected, setSelected] = useState(null);
  const [locked, setLocked] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);

  const current = questions[index];

  // Record the answer (null = time ran out) and lock the question.
  const lockAnswer = (choice) => {
    if (locked) return;
    setSelected(choice);
    setLocked(true);
    setAnswers((prev) => [...prev, { questionId: current.id, selected: choice }]);
  };

  // Countdown: ticks every second until the answer is locked.
  useEffect(() => {
    if (locked || !current) return;
    if (timeLeft === 0) {
      lockAnswer(null);
      return;
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, locked]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!session) return <Navigate to="/" replace />;

  const isLast = index + 1 === questions.length;
  const score = computeScore(questions, answers);
  const progress = ((index + (locked ? 1 : 0)) / questions.length) * 100;

  const handleNext = () => {
    if (isLast) {
      onFinish(answers);
      navigate("/result");
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setLocked(false);
    setTimeLeft(TIME_LIMIT);
  };

  return (
    <div className="container">
      <div className="quiz-top">
        <div>
          <span className="tag">{session.category}</span>
          <p className="muted">
            Question {index + 1} of {questions.length}
          </p>
        </div>
        <div className="quiz-top-right">
          <span key={score} className="score-chip">Score {score}</span>
          <TimerRing timeLeft={timeLeft} total={TIME_LIMIT} />
        </div>
      </div>

      <ProgressBar percent={progress} />

      {/* key remounts Question so its entrance animation replays for every question */}
      <Question key={current.id} question={current} selected={selected} locked={locked} onSelect={lockAnswer} />

      <div className="quiz-actions">
        <Button onClick={handleNext} disabled={!locked}>
          {isLast ? "See results" : "Next question"}
        </Button>
      </div>
    </div>
  );
}
