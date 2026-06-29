
import React from 'react';
import ForgotPasswordHeader from './components/ForgotPasswordHeader';
import ForgotPasswordForm from './components/ForgotPasswordForm';

const ForgotPassword = () => {
  return (
    <div className="min-h-screen bg-[#0a0f1a] text-white flex items-center justify-center p-4 selection:bg-[#00ff88] selection:text-black">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#00ff88]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md bg-[#131c2e] border border-slate-800/80 p-8 rounded-3xl shadow-2xl relative z-10">
        <ForgotPasswordHeader />
        <ForgotPasswordForm />
      </div>
    </div>
  );
};
function ForgotPassword() {
  return (
    <div className="forgot-password">
      <h1>Forgot Password</h1>
    </div>
  );
}

export default ForgotPassword;
