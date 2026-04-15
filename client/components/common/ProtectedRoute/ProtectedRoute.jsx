import { Navigate, useOutletContext } from "react-router-dom";

function ProtectedRoute({ children }) {
  const { user } = useOutletContext();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default ProtectedRoute;