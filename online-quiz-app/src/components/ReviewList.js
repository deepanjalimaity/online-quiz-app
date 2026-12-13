export default function ReviewList({ items }) {
  if (items.length === 0) return <p className="muted center">Nothing to show here. Perfect run!</p>;

  return (
    <ul className="review">
      {items.map(({ q, a, number }, i) => {
        const correct = a.selected === q.answer;
        return (
          <li key={q.id} className={"review-item " + (correct ? "good" : "bad")} style={{ animationDelay: `${i * 70}ms` }}>
            <p className="review-q">
              <span className="review-num">{number}</span> {q.question}
            </p>
            <p className="review-a">
              Your answer:{" "}
              <strong>{a.selected === null ? "No answer (time ran out)" : q.options[a.selected]}</strong>
            </p>
            {!correct && (
              <p className="review-a">
                Correct answer: <strong>{q.options[q.answer]}</strong>
              </p>
            )}
            <p className="muted">{q.explanation}</p>
          </li>
        );
      })}
    </ul>
  );
}
