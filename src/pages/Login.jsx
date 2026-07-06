import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, LogIn, RefreshCw, KeyRound } from 'lucide-react';
import Input from '../components/common/Input';
import useToast from '../hooks/useToast';

import logo from '../assets/logo.png';

export default function Login() {
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // If already authenticated, redirect to dashboard
  useEffect(() => {
    if (localStorage.getItem('divyagems_admin_auth') === 'true') {
      navigate('/');
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // 1. Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    try {
      // Simulate delay for API checking
      await new Promise(resolve => setTimeout(resolve, 800));

      // Check credentials: admin@divyagems.com / admin123
      if (email.trim() === 'admin@divyagems.com' && password === 'admin123') {
        localStorage.setItem('divyagems_admin_auth', 'true');
        addToast('Signed in successfully', 'success');
        navigate('/');
      } else {
        // Generic error message for security
        setError('Invalid email or password');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md p-6 animate-in fade-in duration-200">
      {/* Brand Header */}
      <div className="flex flex-col items-center mb-8">
        <img
          src={logo}
          alt="Divya Gems"
          className="h-10 w-auto object-contain mb-3 select-none"
        />
        <p className="text-xs text-admin-text-secondary mt-0.5">Administrator Control Center</p>
      </div>

      {/* Main card */}
      <div className="bg-white p-8 rounded-2xl border border-admin-border shadow-lg space-y-6">
        <div className="space-y-1.5 text-center">
          <h2 className="text-base font-bold text-admin-text-primary">
            Sign In
          </h2>
          <p className="text-xs text-admin-text-secondary">
            Enter your admin credentials to access the panel.
          </p>
        </div>

        {error && (
          <div className="p-3.5 bg-admin-danger-bg border border-admin-danger/10 rounded-lg text-admin-danger text-xs font-semibold leading-relaxed">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email field */}
          <Input
            label="Email Address"
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            placeholder="admin@divyagems.com"
            required
          />

          {/* Password field */}
          <div className="relative">
            <div className="flex justify-between items-center mb-1">
              <label htmlFor="login-password" className="block text-sm font-medium text-gray-700">
                Password <span className="text-red-500">*</span>
              </label>
              <Link
                to="/forgot-password"
                className="text-xs font-semibold text-admin-text-secondary hover:text-admin-brand transition-colors"
              >
                Forgot password?
              </Link>
            </div>
            
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                placeholder="••••••••"
                required
                className="block w-full rounded-lg border border-gray-300 bg-white pl-3 pr-10 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              
              {/* Show/Hide password toggle icon */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-admin-text-disabled hover:text-admin-text-secondary focus:outline-none cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-1.5 w-full h-11 bg-admin-brand hover:bg-admin-brand/90 text-white rounded-lg text-sm font-semibold shadow transition-all cursor-pointer disabled:opacity-60 mt-2"
          >
            {isLoading ? (
              <RefreshCw className="h-4 w-4 animate-spin" />
            ) : (
              <LogIn className="h-4 w-4" />
            )}
            <span>{isLoading ? 'Signing In...' : 'Sign In'}</span>
          </button>
        </form>

        {/* Developer credentials hint helper */}
        <div className="p-3 bg-gray-55/70 rounded-lg border border-admin-border/50 text-xxs text-admin-text-secondary flex items-start gap-1.5">
          <KeyRound className="h-4.5 w-4.5 text-admin-text-disabled flex-shrink-0 mt-0.5" />
          <div className="leading-relaxed font-medium">
            <span className="font-bold text-admin-text-primary block mb-0.5">Developer credentials:</span>
            <span>Email: <code className="font-mono bg-white px-1 py-0.5 border border-admin-border/30 rounded">admin@divyagems.com</code></span>
            <span className="block mt-0.5">Password: <code className="font-mono bg-white px-1 py-0.5 border border-admin-border/30 rounded">admin123</code></span>
          </div>
        </div>
      </div>
    </div>
  );
}
