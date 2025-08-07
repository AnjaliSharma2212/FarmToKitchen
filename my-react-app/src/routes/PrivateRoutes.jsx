import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, role } = useSelector((state) => state.auth);

  if (!user) return <Navigate to="/auth" />;
  if (!allowedRoles.includes(role)) return <Navigate to="/dashboard" />;
  if (user ? children : <Navigate to="/login" replace />) return children;
};

export default ProtectedRoute;
