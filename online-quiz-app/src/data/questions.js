// Question bank. `answer` is the index of the correct option.
const questions = [
  // ---------- JavaScript ----------
  { id: 1, category: "JavaScript", question: "What does typeof null return?", options: ["null", "undefined", "object", "number"], answer: 2, explanation: "A long-standing JavaScript quirk: typeof null is \"object\"." },
  { id: 2, category: "JavaScript", question: "Which array method adds an item to the end of an array?", options: ["push()", "pop()", "shift()", "unshift()"], answer: 0, explanation: "push() appends; pop() removes from the end." },
  { id: 3, category: "JavaScript", question: "What does the === operator compare?", options: ["Value only", "Type only", "Value and type", "Reference only"], answer: 2, explanation: "Strict equality checks both value and type, with no coercion." },
  { id: 4, category: "JavaScript", question: "What is the result of 0.1 + 0.2 === 0.3?", options: ["true", "false", "undefined", "Error"], answer: 1, explanation: "Floating-point rounding makes 0.1 + 0.2 equal 0.30000000000000004." },
  { id: 5, category: "JavaScript", question: "Which keyword declares a block-scoped constant?", options: ["var", "let", "const", "static"], answer: 2, explanation: "const is block-scoped and cannot be reassigned." },
  { id: 6, category: "JavaScript", question: "Which method creates a new array by transforming every item?", options: ["filter()", "map()", "reduce()", "forEach()"], answer: 1, explanation: "map() returns a new array of the callback's results." },
  { id: 7, category: "JavaScript", question: "What does JSON.stringify() do?", options: ["Parses JSON into an object", "Converts a value to a JSON string", "Validates JSON", "Sorts object keys"], answer: 1, explanation: "stringify turns a JavaScript value into a JSON text string." },
  { id: 8, category: "JavaScript", question: "Which of these is NOT a primitive type?", options: ["Symbol", "BigInt", "Boolean", "Array"], answer: 3, explanation: "Arrays are objects, not primitives." },

  // ---------- React ----------
  { id: 9, category: "React", question: "Which hook adds state to a function component?", options: ["useEffect", "useState", "useRef", "useMemo"], answer: 1, explanation: "useState returns the current value and a setter." },
  { id: 10, category: "React", question: "What is JSX?", options: ["A database language", "A CSS preprocessor", "A syntax extension that looks like HTML", "A testing library"], answer: 2, explanation: "JSX is compiled to React.createElement calls." },
  { id: 11, category: "React", question: "Which prop gives list items a stable identity?", options: ["id", "ref", "index", "key"], answer: 3, explanation: "key helps React match items between renders." },
  { id: 12, category: "React", question: "How does a parent pass data to a child component?", options: ["Props", "Context only", "Local storage", "Refs"], answer: 0, explanation: "Props flow one way, from parent to child." },
  { id: 13, category: "React", question: "Which hook runs side effects such as fetching data?", options: ["useState", "useReducer", "useEffect", "useCallback"], answer: 2, explanation: "useEffect runs after render and can clean up." },
  { id: 14, category: "React", question: "Which attribute replaces class in JSX?", options: ["classname", "className", "cssClass", "styleClass"], answer: 1, explanation: "class is reserved in JavaScript, so JSX uses className." },
  { id: 15, category: "React", question: "Which React Router component navigates without a page reload?", options: ["<a>", "<Link>", "<Redirect>", "<Form>"], answer: 1, explanation: "<Link> changes the URL client-side." },
  { id: 16, category: "React", question: "What is the correct way to add an item to a state array?", options: ["items.push(x)", "items[items.length] = x", "setItems([...items, x])", "items = items + x"], answer: 2, explanation: "Never mutate state; create a new array and pass it to the setter." },

  // ---------- General Knowledge ----------
  { id: 17, category: "General Knowledge", question: "What is the capital of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Perth"], answer: 2, explanation: "Canberra was purpose-built as the capital." },
  { id: 18, category: "General Knowledge", question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Mercury"], answer: 1, explanation: "Iron oxide on its surface gives Mars its red colour." },
  { id: 19, category: "General Knowledge", question: "Which is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: 3, explanation: "The Pacific covers about a third of Earth's surface." },
  { id: 20, category: "General Knowledge", question: "What does HTML stand for?", options: ["HyperText Markup Language", "High Tech Modern Language", "HyperTransfer Markup Logic", "Home Tool Markup Language"], answer: 0, explanation: "HTML is the standard markup language for web pages." },
  { id: 21, category: "General Knowledge", question: "Who wrote Romeo and Juliet?", options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"], answer: 1, explanation: "Shakespeare wrote it in the 1590s." },
  { id: 22, category: "General Knowledge", question: "How many continents are there?", options: ["5", "6", "7", "8"], answer: 2, explanation: "Africa, Antarctica, Asia, Australia, Europe, North America and South America." },
  { id: 23, category: "General Knowledge", question: "What is the chemical symbol for gold?", options: ["Ag", "Gd", "Go", "Au"], answer: 3, explanation: "Au comes from the Latin word aurum." },
  { id: 24, category: "General Knowledge", question: "Which is the fastest land animal?", options: ["Cheetah", "Lion", "Horse", "Greyhound"], answer: 0, explanation: "Cheetahs can reach about 100 km/h in short bursts." },
];

export const CATEGORY_META = {
  JavaScript: { icon: "🟨", blurb: "Types, arrays and core syntax" },
  React: { icon: "⚛️", blurb: "Hooks, JSX and routing" },
  "General Knowledge": { icon: "🌍", blurb: "Science, places and words" },
};

export default questions;
