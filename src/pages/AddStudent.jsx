import { useId, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStudents } from '../components/StudentsContext';

export default function AddStudent() {
  // useId() generates unique, stable IDs to connect each label with its input
  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const courseId = useId();

  const { addStudent } = useStudents();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', phone: '', course: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addStudent(form);
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', course: '' });
  };

  return (
    <div className="form-card">
      {submitted && (
        <div className="banner banner-success">
          Student added successfully.
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor={nameId}>Student Name</label>
          <input
            id={nameId}
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Priya Sharma"
            required
          />
        </div>

        <div className="field">
          <label htmlFor={emailId}>Email</label>
          <input
            id={emailId}
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="priya.sharma@example.com"
            required
          />
        </div>

        <div className="field">
          <label htmlFor={phoneId}>Phone Number</label>
          <input
            id={phoneId}
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="9876543210"
            required
          />
        </div>

        <div className="field">
          <label htmlFor={courseId}>Course</label>
          <input
            id={courseId}
            name="course"
            type="text"
            value={form.course}
            onChange={handleChange}
            placeholder="e.g. Computer Science"
            required
          />
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
          <button type="submit" className="btn">Add Student</button>
          <button type="button" className="btn btn-outline" onClick={() => navigate('/students')}>
            View All Students
          </button>
        </div>
      </form>
    </div>
  );
}
