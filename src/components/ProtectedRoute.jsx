import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { student, loading } = useAuth();
  if (loading) return <p className="p-10 text-center">Loading...</p>;
  return student ? children : <Navigate to="/login" />;
}