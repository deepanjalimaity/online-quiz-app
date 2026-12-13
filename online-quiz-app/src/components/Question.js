import Option from "./Option";

const LETTERS = ["A", "B", "C", "D"];

export default function Question({ question, selected, locked, onSelect }) {
  const stateOf = (i) => {
    if (!locked) return "idle";
    if (i === question.answer) return "correct";
    if (i === selected) return "wrong";
    return "dim";
  };

  const timedOut = locked && selected === null;
  const isCorrect = locked && selected === question.answer;

  return (
    <div className="question-card">
      <h2 className="question-text">{question.question}</h2>

      <div className="options">
        {question.options.map((text, i) => (
          <Option
            key={text}
            index={i}
            letter={LETTERS[i]}
            text={text}
            state={stateOf(i)}
            disabled={locked}
            onClick={() => onSelect(i)}
          />
        ))}
      </div>

      {locked && (
        <div className={`feedback ${isCorrect ? "good" : "bad"}`} role="status">
          <strong>{isCorrect ? "Correct!" : timedOut ? "Time's up!" : "Not quite."}</strong>
          <span>{question.explanation}</span>
        </div>
      )}
    </div>
  );
}
