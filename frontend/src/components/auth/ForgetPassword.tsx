import React, { useState } from 'react';
// --- 1. Import useNavigate ---
import { Link, useNavigate } from 'react-router-dom';

const MailIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
  </svg>
);

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  // --- 2. Initialize the navigate function ---
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter your email address.');
      return;
    }

    setLoading(true);
    setMessage('');
    setError('');

    try {
      const response = await fetch('http://localhost:3001/users/forget-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      if (response.ok) {
        setMessage(data.message || 'If an account with this email exists, a password reset link has been sent.');
        
        // --- 3. Navigate to the reset-password page on success ---
        // We'll wait 2 seconds so the user can read the success message.
        setTimeout(() => {
          // We also pass the email in the state, so the next page knows which user is resetting.
          navigate('/reset-password', { state: { email } });
        }, 2000);

      } else {
        setError(data.message || 'Failed to send reset email. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 dark:from-gray-900 dark:to-blue-900/50 p-4">
      <div className="relative w-full max-w-md bg-white/80 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl overflow-hidden shadow-2xl border border-white/20 dark:border-gray-700/50">
        
        {/* Decorative elements */}
        <div className="absolute -top-16 -left-16 w-48 h-48 rounded-full bg-blue-400/20 dark:bg-blue-500/20 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-24 -right-10 w-64 h-64 rounded-full bg-cyan-400/20 dark:bg-cyan-500/20 blur-3xl"></div>

        <div className="relative p-8 md:p-12">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="p-4 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full mb-6 shadow-lg">
                <MailIcon className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent dark:from-white dark:to-gray-300">
              Forgot Your Password?
            </h1>
            <p className="mt-3 text-gray-600 dark:text-gray-400">
              No worries! Enter your email and we'll send you a reset link.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="sr-only">Email</label>
              <div className="relative group">
                 <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors duration-300 text-gray-400 group-focus-within:text-blue-500">
                    <MailIcon className="w-5 h-5" />
                 </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl transition-all duration-300 
                             focus:border-blue-500 focus:ring-2 focus:ring-blue-200
                             dark:bg-gray-700/50 dark:border-gray-600 dark:focus:ring-blue-500/30 dark:text-white"
                />
              </div>
            </div>

            {message && (
              <div className="p-3 bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 rounded-r-lg">
                <p className="text-sm text-green-800 dark:text-green-200">{message}</p>
              </div>
            )}
            {error && (
              <div className="p-3 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 rounded-r-lg">
                <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 text-lg font-semibold text-white bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl shadow-md transition-all duration-300 
                         hover:from-blue-600 hover:to-cyan-600 hover:shadow-lg 
                         transform hover:-translate-y-0.5 
                         focus:outline-none focus:ring-4 focus:ring-blue-300/50 
                         disabled:opacity-70 disabled:transform-none disabled:hover:shadow-md"
            >
              {loading ? (
                <span className="inline-flex items-center">
                  <svg className="w-5 h-5 mr-3 -ml-1 text-white animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Sending...
                </span>
              ) : (
                'Send Reset Link'
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Remembered your password?{' '}
              <Link to="/signin" className="font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 hover:underline transition-colors duration-300">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;