import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useCurrentUser } from '../hooks/useCurrentUser';
import Loader from './Loader';

function ProtectedRoute() {
  const { currentUser, isCheckingSession } = useCurrentUser();
  const location = useLocation();

  if (isCheckingSession) return <Loader />;
  if (!currentUser) {
    return <Navigate to="/signin" replace state={{ from: location.pathname }} />;
  }
  return <Outlet />;
}

export default ProtectedRoute;