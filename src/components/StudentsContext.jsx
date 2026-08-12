import { createContext, useContext, useState } from 'react';

const StudentsContext = createContext(null);

const initialStudents = [
  { id: 1, name: 'Ananya Rao', email: 'ananya.rao@example.com', phone: '9876543210', course: 'Computer Science' },
  { id: 2, name: 'Rahul Verma', email: 'rahul.verma@example.com', phone: '9123456780', course: 'Electronics' },
  { id: 3, name: 'Sneha Iyer', email: 'sneha.iyer@example.com', phone: '9988776655', course: 'Mechanical' },
];

export function StudentsProvider({ children }) {
  const [students, setStudents] = useState(initialStudents);

  const addStudent = (student) => {
    setStudents((prev) => [...prev, { ...student, id: Date.now() }]);
  };

  return (
    <StudentsContext.Provider value={{ students, addStudent }}>
      {children}
    </StudentsContext.Provider>
  );
}

export function useStudents() {
  return useContext(StudentsContext);
}
