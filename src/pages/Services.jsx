import RouteTab from '../components/RouteTab';

const services = [
  { title: 'Admissions Support', desc: 'Guidance through applications, deadlines, and required documents.' },
  { title: 'Academic Advising', desc: 'One-on-one help choosing courses and planning a semester.' },
  { title: 'Records Management', desc: 'Keep student contact details and enrollment info accurate and current.' },
  { title: 'Career Services', desc: 'Resume reviews, interview prep, and placement drives.' },
];

export default function Services() {
  return (
    <div className="page">
      <RouteTab />
      <div className="hero">
        <h1>Services</h1>
        <p>What the department offers, all in one place.</p>
      </div>
      <div className="card-grid">
        {services.map((s) => (
          <div className="card" key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
