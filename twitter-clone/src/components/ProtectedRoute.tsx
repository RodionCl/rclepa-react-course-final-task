import { Navigate, Outlet } from "react-router-dom";
import { useUserData } from "../context/UserData/useUserData";

export default function ProtectedRoute() {
  const { isAuthenticated } = useUserData();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
