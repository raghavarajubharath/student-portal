import { Link } from 'react-router-dom';
import RouteTab from '../components/RouteTab';

export default function Home() {
  return (
    <div className="page">
      <RouteTab />
      <div className="hero">
        <h1>Welcome to the Student Portal</h1>
        <p>
          A single place to manage student records, browse what the department offers,
          and get in touch — built to demonstrate routing, nested routes, and
          programmatic navigation in React.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem' }}>
          <Link to="/students" className="btn">View Students</Link>
          <Link to="/about" className="btn btn-outline">Learn More</Link>
        </div>
      </div>

      <div className="card-grid">
        <div className="card">
          <h3>Nested Routing</h3>
          <p>The Students section nests All Students and Add Student inside a shared layout via Outlet.</p>
        </div>
        <div className="card">
          <h3>Active Navigation</h3>
          <p>NavLink highlights whichever page you're currently viewing in the top bar.</p>
        </div>
        <div className="card">
          <h3>Programmatic Navigation</h3>
          <p>Logging in sends you to Home automatically using useNavigate(), no click required.</p>
        </div>
      </div>
    </div>
  );
}
