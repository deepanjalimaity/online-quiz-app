import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container center">
      <div className="panel stack">
        <h1 className="result-title">404</h1>
        <p className="muted">That page doesn't exist.</p>
        <Link to="/" className="btn btn-primary">Back to start</Link>
      </div>
    </div>
  );
}
