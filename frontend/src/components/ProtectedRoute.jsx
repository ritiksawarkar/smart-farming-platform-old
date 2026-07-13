import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#040F18] font-sans">
        <div className="relative flex items-center justify-center">
          {/* Animated Spinner circles */}
          <div className="w-16 h-16 rounded-full border-4 border-[#1E2B38] border-t-[#53E97F] animate-spin"></div>
          <div className="absolute w-8 h-8 rounded-full bg-[#53E97F]/10 animate-ping"></div>
        </div>
        <p className="mt-6 font-mono text-[11px] text-[#53E97F] font-semibold tracking-[0.2em] uppercase animate-pulse">
          Loading Security Session...
        </p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
