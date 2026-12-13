# QuizBlitz – Online Quiz App (React + create-react-app)

An animated, responsive quiz with a Start → Quiz → Result flow.

## Run
```bash
npm install
npm start        # http://localhost:3000
npm run build    # production build
```

## Concepts demonstrated
| Concept | Where |
|---|---|
| CRA project setup | `react-scripts`, `public/index.html`, `src/index.js` |
| JSX (HTML → JSX: `className`, `htmlFor`, self-closing tags, `{}` expressions) | all components |
| Reusable components | `Question`, `Option`, `ProgressBar`, `TimerRing`, `ScoreRing`, `ReviewList`, `Button` |
| State and hooks | `useState`, `useEffect` (timer), custom `useCountUp`; lifted state in `App.js` |
| Array methods | `map` (render options/questions), `filter` (category, mistakes), `reduce` (score), `findIndex`, `some`/`Set` |
| Routing | `/` Start, `/quiz`, `/result`, `*` 404, `Navigate` guards, `Link`, `useNavigate` |
| Styling | Global CSS (`styles/index.css`), CSS Modules (`Option`, `ProgressBar`), inline styles (SVG rings, progress width, stagger delays) |
| Animation | keyframes: page transitions, option slide-in, correct pop / wrong shake, timer pulse, count-up score, confetti |
| Responsive | CSS grid and a mobile breakpoint, reduced-motion support |

Add questions in `src/data/questions.js` (new categories appear automatically; add an icon in `CATEGORY_META`).
