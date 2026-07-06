import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, CheckCircle } from 'lucide-react';
import Input from '../components/common/Input';

import logo from '../assets/logo.png';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Email format validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      setError('Email address is required');
      return;
    }
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    try {
      // Simulate delay for API call (POST /auth/forgot-password)
      await new Promise(resolve => setTimeout(resolve, 900));
      setIsSent(true);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleContinue = () => {
    navigate(`/verify-otp?email=${encodeURIComponent(email)}`);
  };

  return (
    <div className="w-full max-w-md p-6">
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
        
        {/* Back Link - Top Left of Card (only shown when not sent) */}
        {!isSent && (
          <div className="absolute top-4 left-6">
            <Link
              to="/login"
              className="inline-flex items-center gap-1 text-xs font-semibold text-admin-text-secondary hover:text-admin-brand transition-colors focus:outline-none"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Login</span>
            </Link>
          </div>
        )}

        {isSent ? (
          /* SUCCESS CONFIRMATION STATE */
          <div className="space-y-6 text-center py-2 pt-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="h-12 w-12 rounded-full bg-admin-success-bg text-admin-success flex items-center justify-center mx-auto ring-8 ring-admin-success-bg/40">
              <CheckCircle className="h-6 w-6" />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-base font-bold text-admin-text-primary">
                Code sent!
              </h2>
              <p className="text-sm text-admin-text-secondary leading-relaxed font-medium">
                Check <span className="font-bold text-admin-text-primary">{email}</span> for your verification code.
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleContinue}
                className="inline-flex items-center justify-center gap-1.5 w-full h-11 bg-admin-brand hover:bg-admin-brand/90 text-white rounded-lg text-sm font-bold shadow transition-colors cursor-pointer"
              >
                <span>Continue</span>
              </button>
            </div>
          </div>
        ) : (
          /* FORM STATE */
          <form onSubmit={handleSubmit} className="space-y-4 pt-4">
            <div className="space-y-1.5 text-center mb-4">
              <h2 className="text-lg font-bold text-admin-text-primary">
                Forgot your password?
              </h2>
              <p className="text-xs text-admin-text-secondary max-w-xs mx-auto leading-relaxed">
                Enter your admin email and we'll send you a code to reset it.
              </p>
            </div>

            {error && (
              <div className="p-3.5 bg-admin-danger-bg border border-admin-danger/10 rounded-lg text-admin-danger text-xs font-semibold">
                {error}
              </div>
            )}

            {/* Email Field */}
            <Input
              label="Admin Email"
              id="reset-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              placeholder="admin@divyagems.com"
              required
            />

            {/* Submit button */}
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center justify-center gap-2 w-full h-11 bg-admin-brand hover:bg-admin-brand/90 text-white rounded-lg text-sm font-bold shadow transition-all cursor-pointer disabled:opacity-60 mt-2"
            >
              <span>{isLoading ? 'Sending Reset Code...' : 'Send Reset Code'}</span>
              {!isLoading && <Send className="h-4 w-4" />}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
