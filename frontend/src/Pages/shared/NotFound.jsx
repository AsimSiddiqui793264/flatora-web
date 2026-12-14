import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="c">
      <h2>Page not found</h2>
      <Link className="b" to="/">Go home</Link>
    </div>
  );
}
