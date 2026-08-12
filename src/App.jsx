import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import { AuthProvider } from './components/AuthContext';
import { StudentsProvider } from './components/StudentsContext';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Students from './pages/Students';
import AllStudents from './pages/AllStudents';
import AddStudent from './pages/AddStudent';
import Login from './pages/Login';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <AuthProvider>
      <StudentsProvider>
        <BrowserRouter>
          <div className="app-shell">
            <Navbar />

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/contact" element={<Contact />} />

              {/* Nested routing: Students is the parent, All Students / Add Student are children rendered via Outlet */}
              <Route path="/students" element={<Students />}>
                <Route index element={<AllStudents />} />
                <Route path="add" element={<AddStudent />} />
              </Route>

              <Route path="/login" element={<Login />} />

              {/* Wildcard route for unmatched URLs */}
              <Route path="*" element={<NotFound />} />
            </Routes>

            <footer className="site-footer">
              Student Portal — built with React Router DOM
            </footer>
          </div>
        </BrowserRouter>
      </StudentsProvider>
    </AuthProvider>
  );
}
