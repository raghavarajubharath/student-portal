import { NavLink, Outlet } from 'react-router-dom';
import RouteTab from '../components/RouteTab';

const linkClass = ({ isActive }) => (isActive ? 'active-link' : '');

export default function Students() {
  return (
    <div className="page">
      <RouteTab />
      <div className="hero" style={{ paddingBottom: '0.5rem' }}>
        <h1>Students</h1>
        <p>Browse the current roster or register a new student. This section uses nested routing.</p>
      </div>

      <div className="students-shell">
        <aside className="students-subnav">
          <NavLink to="/students" end className={linkClass}>All Students</NavLink>
          <NavLink to="/students/add" className={linkClass}>Add Student</NavLink>
        </aside>

        <div className="students-content">
          {/* Child routes (All Students / Add Student) render here */}
          <Outlet />
        </div>
      </div>
    </div>
  );
}
