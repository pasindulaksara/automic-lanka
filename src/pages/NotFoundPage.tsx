import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="notfound">
      <span className="eyebrow gold">404 / WRONG TURN</span>
      <h1>THIS ROAD<br />GOES NOWHERE.</h1>
      <Link className="btn btn-gold" to="/">
        BACK TO HOME <ArrowRight size={18} />
      </Link>
    </main>
  );
}
