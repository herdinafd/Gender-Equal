import { Navigate } from "react-router-dom";

const adminRoute = ({ children }) => {

  const user = JSON.parse(localStorage.getItem("userData"));

  if (!user || user.role !== "admin") {
    return <Navigate to="/adminDashboard" />;
  }

  return children;
};

export default adminRoute;