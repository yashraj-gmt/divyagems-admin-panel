import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, KeyRound, RefreshCw } from 'lucide-react';
import useToast from '../hooks/useToast';

import logo from '../assets/logo.png';

export default function VerifyOtp() {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email') || 'admin@divyagems.com';

  // 6 digits state
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Countdown timer state (starts at 45 seconds)
  const [countdown, setCountdown] = useState(45);

  // Refs for the inputs to manage focus
  const inputRefs = [
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null)
  ];

  // Tick countdown timer
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  // Check if all 6 digits are typed
  const isOtpComplete = otp.every(digit => digit !== '');

  // Auto-submit when all 6 digits are filled
  useEffect(() => {
    if (isOtpComplete) {
      handleVerify(otp.join(''));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOtpComplete]);

  // Handle single character change
  const handleChange = (value, index) => {
    if (isNaN(value)) return; // numeric only
    
    const newOtp = [...otp];
    // Keep only the last character entered
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);
    setError('');

    // Advance focus if value is entered
    if (value && index < 5) {
      inputRefs[index + 1].current.focus();
    }
  };

  // Handle backspace movement
  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace') {
      if (!otp[index] && index > 0) {
        // Clear previous cell and focus it
        const newOtp = [...otp];
        newOtp[index - 1] = '';
        setOtp(newOtp);
        inputRefs[index - 1].current.focus();
      }
    }
  };

  // Clipboard paste support splits a pasted 6-digit code
  const handlePaste = (e) => {
    e.preventDefault();
    const data = e.clipboardData.getData('text').trim();
    if (data.length === 6 && /^\d+$/.test(data)) {
      const newOtp = data.split('');
      setOtp(newOtp);
      inputRefs[5].current.focus();
      setError('');
    }
  };

  // Verification submission logic
  const handleVerify = async (codeValue) => {
    const code = codeValue || otp.join('');
    if (code.length < 6) return;

    setError('');
    setIsLoading(true);
    try {
      // Simulate API verification call (POST /auth/verify-otp)
      await new Promise(resolve => setTimeout(resolve, 800));

      // Mock verify code: 123456
      if (code === '123456') {
        addToast('OTP verified successfully', 'success');
        navigate(`/reset-password?email=${encodeURIComponent(email)}&token=verified_token_123456`);
      } else {
        setError('Invalid or expired code. Please try again or request a new one.');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Resend code trigger
  const handleResend = async () => {
    if (countdown > 0) return;
    
    setError('');
    setOtp(['', '', '', '', '', '']);
    inputRefs[0].current.focus();
    
    try {
      addToast('Verification code resent successfully', 'success');
      setCountdown(45); // restart countdown
    } catch {
      setError('Failed to resend code. Please try again.');
    }
  };

  // Format countdown time display
  const formatCountdown = () => {
    const minutes = Math.floor(countdown / 60);
    const seconds = countdown % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <div className="w-full max-w-md p-6 animate-in fade-in duration-200">
      {/* Brand logo container */}
      <div className="flex flex-col items-center mb-6">
        <img
          src={logo}
          alt="Divya Gems"
          className="h-10 w-auto object-contain mb-3 select-none"
        />
        <p className="text-xs text-admin-text-secondary mt-0.5">Admin Portal</p>
      </div>

      {/* Card wrapper */}
      <div className="bg-white p-8 rounded-2xl border border-admin-border shadow-lg relative">
        
        {/* Back Link - Top Left of Card */}
        <div className="absolute top-4 left-6">
          <Link
            to="/forgot-password"
            className="inline-flex items-center gap-1 text-xs font-semibold text-admin-text-secondary hover:text-admin-brand transition-colors focus:outline-none"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </Link>
        </div>

        {/* Content & Heading */}
        <div className="space-y-4 pt-4 text-center">
          <div className="space-y-1.5">
            <h2 className="text-lg font-bold text-admin-text-primary">
              Verify your identity
            </h2>
            <p className="text-xs text-admin-text-secondary max-w-xs mx-auto leading-relaxed font-medium">
              Enter the 6-digit code sent to <span className="font-semibold text-admin-text-primary break-all">{email}</span>
            </p>
          </div>

          {error && (
            <div className="p-3.5 bg-admin-danger-bg border border-admin-danger/10 rounded-lg text-admin-danger text-xs font-semibold text-left leading-relaxed">
              {error}
            </div>
          )}

          {/* 6 Digit Input Grid */}
          <div className="flex justify-between items-center gap-2 py-2">
            {otp.map((digit, idx) => (
              <input
                key={idx}
                ref={inputRefs[idx]}
                id={`otp-${idx}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(e.target.value, idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                onPaste={idx === 0 ? handlePaste : undefined}
                className="w-12 h-12 text-center text-lg font-bold text-admin-text-primary bg-gray-50 border border-gray-300 rounded-xl focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all font-mono"
              />
            ))}
          </div>

          {/* Submit button */}
          <button
            type="button"
            onClick={() => handleVerify()}
            disabled={!isOtpComplete || isLoading}
            className="inline-flex items-center justify-center gap-1.5 w-full h-11 bg-admin-brand hover:bg-admin-brand/90 text-white rounded-lg text-sm font-bold shadow transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed mt-2"
          >
            {isLoading && <RefreshCw className="h-4 w-4 animate-spin" />}
            <span>Verify Code</span>
          </button>

          {/* Countdown & Resend Code Controls */}
          <div className="text-center pt-2 text-xs">
            {countdown > 0 ? (
              <span className="text-admin-text-secondary font-medium">
                Didn't receive the code? Resend in <span className="font-bold font-mono">{formatCountdown()}</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={handleResend}
                className="text-admin-brand hover:underline font-bold transition-colors cursor-pointer focus:outline-none"
              >
                Didn't receive the code? Resend code
              </button>
            )}
          </div>

          {/* Developer Credentials Hint */}
          <div className="p-3 bg-gray-55/70 rounded-lg border border-admin-border/50 text-xxs text-admin-text-secondary flex items-start gap-1.5 text-left mt-2">
            <KeyRound className="h-4.5 w-4.5 text-admin-text-disabled flex-shrink-0 mt-0.5" />
            <div className="leading-relaxed font-medium">
              <span className="font-bold text-admin-text-primary block mb-0.5">Developer Tip:</span>
              <span>The mock verification code is <code className="font-mono bg-white px-1.5 py-0.5 border border-admin-border/30 rounded font-bold">123456</code></span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
