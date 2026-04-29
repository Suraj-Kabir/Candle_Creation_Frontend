import { Navigate } from "react-router-dom";

const AuthRoute = ({ children }: any) => {
  const token = !!localStorage.getItem("token");

  if (token) {
    return <Navigate to="/user/order" replace />;
  }
  return children;
};

export default AuthRoute;
