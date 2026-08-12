# Student Portal — React Router DOM Assignment

A multi-page React app demonstrating BrowserRouter, Routes/Route, NavLink active
styling, nested routing with Outlet, useId(), and useNavigate().

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

## Pages

- `/` Home
- `/about` About
- `/services` Services
- `/contact` Contact
- `/students` Students (parent route)
  - `/students` (index) → All Students
  - `/students/add` → Add Student (form uses useId())
- `/login` Login (useNavigate() sends you to Home on success)
- any unmatched URL → 404 Page Not Found (useNavigate() button "Go Back Home")

## Notes

- Login is a simple client-side demo: any non-empty username/password works.
  It's stored in localStorage via an AuthContext, and the navbar shows
  "Log Out" once signed in.
- Students added via the form are held in a StudentsContext, so they
  immediately show up in "All Students".
