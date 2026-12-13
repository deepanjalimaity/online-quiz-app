import styles from "./Option.module.css";

// state: "idle" | "correct" | "wrong" | "dim"
export default function Option({ letter, text, state, index, disabled, onClick }) {
  return (
    <div className={styles.wrap} style={{ animationDelay: `${index * 80}ms` }}>
      <button
        className={`${styles.option} ${styles[state] || ""}`}
        disabled={disabled}
        onClick={onClick}
      >
        <span className={styles.letter}>{letter}</span>
        <span className={styles.text}>{text}</span>
        {state === "correct" && <span className={styles.mark}>✓</span>}
        {state === "wrong" && <span className={styles.mark}>✗</span>}
      </button>
    </div>
  );
}
