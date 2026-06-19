import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = ({ isAdmin }) => {
  return isAdmin ? <Outlet /> : <Navigate to="/" replace />;
};

export default PrivateRoute;
