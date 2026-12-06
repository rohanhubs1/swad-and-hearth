import { Navigate, useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function ProtectedRoute({ children, requireRole }) {
  const { currentUser } = useStore();
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (requireRole && currentUser.role !== requireRole) {
    return <Navigate to="/account" replace />;
  }

  return children;
}
