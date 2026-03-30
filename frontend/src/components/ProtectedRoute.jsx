import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children, isAuthenticated }) {
  // Check if user is authenticated
  if (!isAuthenticated) {
    // Redirect to login if not authenticated
    return <Navigate to="/login" replace />;
  }

  // User is authenticated, render the component
  return children;
}
