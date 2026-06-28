import React, { useState } from 'react';
import { Mail, KeyRound, Lock, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const ForgotPasswordForm = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleNextStep = (e) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      setIsSubmitted(true);
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    }
  };

  return (
    <div className="w-full">
      {/* Progress Bar Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs text-gray-400 mb-2 font-medium">
          <span>Step {step} of 3</span>
          <span className="text-[#00ff88]">
            {step === 1 ? 'Verify Email' : step === 2 ? 'Enter OTP' : 'New Password'}
          </span>
        </div>
        <div className="w-full bg-[#0a0f1a] h-2 rounded-full overflow-hidden border border-slate-800">
          <div
            className="bg-[#00ff88] h-full transition-all duration-500 shadow-[0_0_10px_rgba(0,255,136,0.5)]"
            style={{ width: `${(step / 3) * 100}%` }}
          ></div>
        </div>
      </div>

      {isSubmitted ? (
        <div className="text-center py-8 space-y-4">
          <div className="w-16 h-16 bg-[#00ff88]/20 border border-[#00ff88] rounded-full flex items-center justify-center mx-auto text-[#00ff88] shadow-[0_0_20px_rgba(0,255,136,0.4)] animate-bounce">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold text-white">Password Reset Successful!</h3>
          <p className="text-xs text-gray-400">Redirecting you to login page...</p>
        </div>
      ) : (
        <form onSubmit={handleNextStep} className="space-y-5">
          {/* STEP 1: EMAIL */}
          {step === 1 && (
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                Registered Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="operator@agriintel.io"
                  className="w-full bg-[#0a0f1a] text-white text-sm placeholder-gray-500 pl-11 pr-4 py-3 rounded-xl border border-slate-700/80 focus:outline-none focus:border-[#00ff88] focus:ring-2 focus:ring-[#00ff88]/30 transition-all shadow-inner"
                />
              </div>
              <p className="text-[11px] text-gray-400 mt-2">
                We will send a 6-digit verification code to this email.
              </p>
            </div>
          )}

          {/* STEP 2: OTP */}
          {step === 2 && (
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                Enter Verification Code
              </label>
              <div className="relative">
                <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="123456"
                  className="w-full bg-[#0a0f1a] text-white text-base tracking-widest font-mono text-center placeholder-gray-600 py-3 pl-11 pr-4 rounded-xl border border-slate-700/80 focus:outline-none focus:border-[#00ff88] focus:ring-2 focus:ring-[#00ff88]/30 transition-all shadow-inner"
                />
              </div>
              <p className="text-[11px] text-gray-400 mt-2 flex justify-between">
                <span>Code sent to {email || 'your email'}</span>
                <button type="button" onClick={() => setStep(1)} className="text-[#00ff88] hover:underline font-medium">
                  Change Email
                </button>
              </p>
            </div>
          )}

          {/* STEP 3: NEW PASSWORD */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                  New Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-[#0a0f1a] text-white text-sm placeholder-gray-500 pl-11 pr-4 py-3 rounded-xl border border-slate-700/80 focus:outline-none focus:border-[#00ff88] focus:ring-2 focus:ring-[#00ff88]/30 transition-all shadow-inner"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                  Confirm New Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-[#0a0f1a] text-white text-sm placeholder-gray-500 pl-11 pr-4 py-3 rounded-xl border border-slate-700/80 focus:outline-none focus:border-[#00ff88] focus:ring-2 focus:ring-[#00ff88]/30 transition-all shadow-inner"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Action Button */}
          <button
            type="submit"
            className="w-full bg-[#00ff88] hover:bg-[#00e67a] text-black font-bold py-3 px-4 rounded-xl shadow-[0_0_20px_rgba(0,255,136,0.3)] hover:shadow-[0_0_25px_rgba(0,255,136,0.5)] transition-all duration-200 mt-6 cursor-pointer"
          >
            {step === 1 ? 'Send Reset Link' : step === 2 ? 'Verify Code' : 'Reset Password'}
          </button>
        </form>
      )}

      {/* Back to Login */}
      <div className="mt-8 text-center pt-6 border-t border-slate-800/80">
        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-[#00ff88] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Login</span>
        </Link>
      </div>
    </div>
  );
};

export default ForgotPasswordForm;
