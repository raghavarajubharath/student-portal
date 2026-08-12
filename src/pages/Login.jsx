import { useId, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';

export default function Login() {
  const userId = useId();
  const passId = useId();
  const navigate = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password.');
      return;
    }

    // Login successful -> log the user in, then navigate programmatically to Home
    login(username.trim());
    navigate('/');
  };

  const handleGoToStudents = () => {
    // useNavigate() used again here, independent of the login flow
    navigate('/students');
  };

  return (
    <div className="page">
      <div className="login-shell">
        <div className="form-card" style={{ width: '100%', maxWidth: 380 }}>
          <h1 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Login</h1>
          <p className="form-note">Sign in to access the student portal.</p>

          {error && <div className="banner banner-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor={userId}>Username</label>
              <input
                id={userId}
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. admin"
              />
            </div>

            <div className="field">
              <label htmlFor={passId}>Password</label>
              <input
                id={passId}
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
              <button type="submit" className="btn">Log In</button>
              <button type="button" className="btn btn-outline" onClick={handleGoToStudents}>
                Go to Students
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
