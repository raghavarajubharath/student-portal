import RouteTab from '../components/RouteTab';

export default function Contact() {
  return (
    <div className="page">
      <RouteTab />
      <div className="hero">
        <h1>Contact</h1>
        <p>Reach out with questions about admissions, records, or anything else.</p>
      </div>
      <div className="card-grid">
        <div className="card">
          <h3>Email</h3>
          <p>registrar@studentportal.edu</p>
        </div>
        <div className="card">
          <h3>Phone</h3>
          <p>+91 98765 43210</p>
        </div>
        <div className="card">
          <h3>Office Hours</h3>
          <p>Monday – Friday, 9:00 AM – 5:00 PM</p>
        </div>
      </div>
    </div>
  );
}
