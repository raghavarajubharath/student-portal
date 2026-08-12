import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="not-found">
        <div className="stamp">404</div>
        <h1>Page Not Found</h1>
        <p>The page you are looking for does not exist.</p>
        <button className="btn" onClick={() => navigate('/')}>
          Go Back Home
        </button>
      </div>
    </div>
  );
}
