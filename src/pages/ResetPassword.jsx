import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle, ShieldAlert, RefreshCw, Eye, EyeOff } from 'lucide-react';
import useToast from '../hooks/useToast';
import { cn } from '../utils/classNames';

import logo from '../assets/logo.png';

export default function ResetPassword() {
  const { addToast } = useToast();
  const [searchParams] = useSearchParams();
  
  // Read token from URL query parameters
  const token = searchParams.get('token');

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Validation error states
  const [confirmError, setConfirmError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Validate token presence on mount
  const isTokenExpired = !token || token.toLowerCase() === 'expired';

  // Live password validation
  const validationState = useMemo(() => {
    const lengthValid = newPassword.length >= 8;
    const uppercaseValid = /[A-Z]/.test(newPassword);
    const numberValid = /[0-9]/.test(newPassword);
    return {
      lengthValid,
      uppercaseValid,
      numberValid,
      allValid: lengthValid && uppercaseValid && numberValid
    };
  }, [newPassword]);

  // Live password strength indicator (visual encouragement)
  const strengthState = useMemo(() => {
    if (!newPassword) return { score: 0, label: '', color: 'bg-gray-200' };
    
    let score = 0;
    const hasUppercase = /[A-Z]/.test(newPassword);
    const hasNumber = /[0-9]/.test(newPassword);
    
    if (newPassword.length >= 6) {
      score = 1;
    }
    if (newPassword.length >= 6 && (hasUppercase || hasNumber)) {
      score = 2;
    }
    if (newPassword.length >= 8 && hasUppercase && hasNumber) {
      score = 3;
    }
    
    if (score === 1) {
      return { score: 1, label: 'Weak', color: 'bg-admin-danger' };
    }
    if (score === 2) {
      return { score: 2, label: 'Medium', color: 'bg-amber-500' };
    }
    if (score === 3) {
      return { score: 3, label: 'Strong', color: 'bg-admin-success' };
    }
    
    return { score: 1, label: 'Weak', color: 'bg-admin-danger' }; // default fallback for short strings
  }, [newPassword]);

  // Validate passwords match on blur
  const handleConfirmBlur = () => {
    if (confirmPassword && newPassword !== confirmPassword) {
      setConfirmError('Passwords do not match');
    } else {
      setConfirmError('');
    }
  };

  // Submit Password reset form (POST /auth/reset-password)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!validationState.allValid) {
      setSubmitError('Please meet all password validation criteria');
      return;
    }

    if (newPassword !== confirmPassword) {
      setConfirmError('Passwords do not match');
      return;
    }

    setIsLoading(true);
    try {
      // Simulate delay for API call (POST /auth/reset-password)
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      addToast('Password reset successful', 'success');
      setIsSuccess(true);
    } catch {
      setSubmitError('Failed to reset password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const isFormValid = validationState.allValid && confirmPassword && newPassword === confirmPassword && !confirmError;

  return (
    <div className="w-full max-w-md p-6">
      {/* Brand Header */}
      <div className="flex flex-col items-center mb-6">
        <img
          src={logo}
          alt="Divya Gems"
          className="h-10 w-auto object-contain mb-3 select-none"
        />
        <p className="text-xs text-admin-text-secondary mt-0.5">Admin Portal</p>
      </div>

      {/* Main card wrapper */}
      <div className="bg-white p-8 rounded-2xl border border-admin-border shadow-lg space-y-6">
        
        {isTokenExpired ? (
          /* TOKEN EXPIRED ERROR STATE */
          <div className="space-y-5 py-2 animate-in fade-in zoom-in-95 duration-200">
            <div className="h-12 w-12 rounded-full bg-admin-danger-bg text-admin-danger flex items-center justify-center mx-auto ring-8 ring-admin-danger-bg/40">
              <ShieldAlert className="h-6 w-6" />
            </div>

            <div className="space-y-1.5 text-center">
              <h2 className="text-base font-bold text-admin-text-primary">
                Reset Link Expired
              </h2>
              <p className="text-sm text-admin-text-secondary leading-relaxed font-medium">
                This reset link has expired or is invalid. Please request a new one to continue.
              </p>
            </div>

            <div className="pt-3 border-t border-admin-border/60">
              <Link
                to="/forgot-password"
                className="inline-flex items-center justify-center gap-1.5 w-full h-11 bg-admin-brand hover:bg-admin-brand/90 text-white rounded-lg text-sm font-bold shadow transition-colors"
              >
                <span>Request New Link</span>
              </Link>
            </div>
          </div>
        ) : isSuccess ? (
          /* SUCCESS RESET STATE */
          <div className="space-y-5 text-center py-2 animate-in fade-in zoom-in-95 duration-200">
            <div className="h-12 w-12 rounded-full bg-admin-success-bg text-admin-success flex items-center justify-center mx-auto ring-8 ring-admin-success-bg/40">
              <CheckCircle className="h-6 w-6" />
            </div>

            <div className="space-y-1.5">
              <h2 className="text-base font-bold text-admin-text-primary">
                Password reset successful
              </h2>
              <p className="text-sm text-admin-text-secondary leading-relaxed font-medium">
                Your new password has been set. All existing active sessions have been revoked.
              </p>
            </div>

            <div className="pt-3">
              <Link
                to="/login"
                className="inline-flex items-center justify-center w-full h-11 bg-admin-brand hover:bg-admin-brand/90 text-white rounded-lg text-sm font-bold shadow transition-colors"
              >
                <span>Continue to Login</span>
              </Link>
            </div>
          </div>
        ) : (
          /* FORM ENTRY STATE */
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5 text-center mb-4">
              <h2 className="text-lg font-bold text-admin-text-primary">
                Set a new password
              </h2>
              <p className="text-xs text-admin-text-secondary max-w-xs mx-auto leading-relaxed">
                Choose a strong password containing numbers and uppercase letters.
              </p>
            </div>

            {submitError && (
              <div className="p-3.5 bg-admin-danger-bg border border-admin-danger/10 rounded-lg text-admin-danger text-xs font-semibold leading-relaxed">
                {submitError}
              </div>
            )}

            {/* New Password input */}
            <div className="space-y-1.5">
              <label htmlFor="new-password" className="block text-sm font-medium text-gray-700">
                New Password <span className="text-red-500">*</span>
              </label>
              
              <div className="relative">
                <input
                  id="new-password"
                  type={showNewPassword ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    if (submitError) setSubmitError('');
                  }}
                  placeholder="Enter new password"
                  required
                  className="block w-full rounded-lg border border-gray-300 bg-white pl-3 pr-10 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                
                {/* Show/Hide password toggle */}
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-admin-text-disabled hover:text-admin-text-secondary focus:outline-none cursor-pointer"
                >
                  {showNewPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              
              {/* Password Requirement Labels */}
              <p className="text-xxs text-admin-text-secondary font-medium mt-1 leading-relaxed">
                Must contain at least 8 characters, one uppercase letter, and one number.
              </p>

              {/* Password strength indicator bars */}
              {newPassword && (
                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between items-center text-xxs font-semibold">
                    <span className="text-admin-text-secondary">Password Strength:</span>
                    <span className={cn(
                      strengthState.score === 1 && "text-admin-danger",
                      strengthState.score === 2 && "text-amber-500",
                      strengthState.score === 3 && "text-admin-success"
                    )}>
                      {strengthState.label}
                    </span>
                  </div>
                  <div className="flex gap-1 h-1.5 w-full">
                    {[1, 2, 3].map((val) => (
                      <div
                        key={val}
                        className={cn(
                          "h-full flex-1 rounded transition-colors",
                          val <= strengthState.score ? strengthState.color : "bg-gray-150"
                        )}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Confirm Password input */}
            <div className="space-y-1.5">
              <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700">
                Confirm Password <span className="text-red-500">*</span>
              </label>
              
              <div className="relative">
                <input
                  id="confirm-password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (confirmError) setConfirmError('');
                  }}
                  onBlur={handleConfirmBlur}
                  placeholder="Confirm new password"
                  required
                  className={cn(
                    "block w-full rounded-lg border bg-white pl-3 pr-10 py-2 text-sm focus:outline-none focus:ring-1",
                    confirmError 
                      ? "border-admin-danger focus:border-admin-danger focus:ring-admin-danger/55" 
                      : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  )}
                />
                
                {/* Show/Hide password toggle */}
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-admin-text-disabled hover:text-admin-text-secondary focus:outline-none cursor-pointer"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>

              {confirmError && (
                <p className="text-xxs text-admin-danger font-bold mt-1">
                  {confirmError}
                </p>
              )}
            </div>

            {/* Reset Password submit button */}
            <button
              type="submit"
              disabled={!isFormValid || isLoading}
              className="inline-flex items-center justify-center gap-1.5 w-full h-11 bg-admin-brand hover:bg-admin-brand/90 text-white rounded-lg text-sm font-bold shadow transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {isLoading && <RefreshCw className="h-4 w-4 animate-spin" />}
              <span>Reset Password</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
