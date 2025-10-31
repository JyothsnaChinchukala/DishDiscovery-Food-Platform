import { Navigate } from "react-router-dom";
import Cookies from "js-cookie";

const RedirectIfAuth = ({ children }) => {
  const token = Cookies.get("jwttoken");

  // If token exists, redirect to home
  if (token) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default RedirectIfAuth;
