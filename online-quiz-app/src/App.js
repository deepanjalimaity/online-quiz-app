import { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Background from "./components/Background";
import Start from "./pages/Start";
import Quiz from "./pages/Quiz";
import Result from "./pages/Result";
import NotFound from "./pages/NotFound";
import questions from "./data/questions";
import { buildQuestions } from "./utils/helpers";

export default function App() {
  const location = useLocation();
  // Lifted state shared between the Start, Quiz and Result routes.
  const [session, setSession] = useState(null); // { name, category, questions }
  const [answers, setAnswers] = useState(null); // [{ questionId, selected }]

  const startSession = (name, category) => {
    setSession({ name: name.trim() || "Player", category, questions: buildQuestions(questions, category) });
    setAnswers(null);
  };

  return (
    <>
      <Background />
      {/* key re-mounts the wrapper on every route change, replaying the enter animation */}
      <div key={location.pathname} className="page">
        <Routes>
          <Route path="/" element={<Start onStart={startSession} />} />
          <Route path="/quiz" element={<Quiz session={session} onFinish={setAnswers} />} />
          <Route
            path="/result"
            element={<Result session={session} answers={answers} onRetry={startSession} />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  );
}
