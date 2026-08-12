import RouteTab from '../components/RouteTab';

export default function About() {
  return (
    <div className="page">
      <RouteTab />
      <div className="hero">
        <h1>About Us</h1>
        <p>
          The Student Portal is a demo department site built to showcase clean routing
          patterns in a real React application — from simple page navigation to nested
          layouts and form handling.
        </p>
      </div>
      <div className="card-grid">
        <div className="card">
          <h3>Our Mission</h3>
          <p>Give students and staff one clear, well-organized place to find information and manage records.</p>
        </div>
        <div className="card">
          <h3>Our Approach</h3>
          <p>Simple layouts, consistent navigation, and forms that are easy to fill out correctly the first time.</p>
        </div>
      </div>
    </div>
  );
}
