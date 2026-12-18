import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="min-h-8">
      <div className="container">
        <Link to="/" className="flex gap-2.5 text-lg">
          <span className="text-cyan-600">✦</span>
          <div className="">Rock, Paper, Scissors</div>
        </Link>
      </div>
    </header>
  );
}
