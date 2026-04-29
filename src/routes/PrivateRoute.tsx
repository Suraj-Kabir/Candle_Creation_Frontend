import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }: any) => {
  const token = !!localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/account/login" replace />;
  }

  return children;
};

export default PrivateRoute;
