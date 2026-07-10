import React from 'react';
import { Navigate } from 'react-router-dom';

function Landing() {
  // Automatically redirect root path visitors to the main dashboard page
  return <Navigate to="/dashboard" replace />;
}

export default Landing;
