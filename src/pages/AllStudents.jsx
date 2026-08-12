import { useStudents } from '../components/StudentsContext';

export default function AllStudents() {
  const { students } = useStudents();

  if (students.length === 0) {
    return (
      <div className="empty-state">
        <p>No students registered yet. Use "Add Student" to create the first record.</p>
      </div>
    );
  }

  return (
    <table className="roster-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Course</th>
        </tr>
      </thead>
      <tbody>
        {students.map((s) => (
          <tr key={s.id}>
            <td>{s.name}</td>
            <td>{s.email}</td>
            <td>{s.phone}</td>
            <td>{s.course}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
