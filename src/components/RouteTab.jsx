import { useLocation } from 'react-router-dom';

export default function RouteTab() {
  const location = useLocation();
  return <span className="route-tab">route: {location.pathname}</span>;
}
