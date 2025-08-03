import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

// --- Icons ---
const TokenIcon = ({ className = "w-5 h-5" }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l-4 4-4-4 4-4"></path></svg>;
const LockKeyIcon = ({ className = "w-8 h-8" }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a4 4 0 11-8 0 4 4 0 018 0zM9 15l-6 6m0 0l6-6m-6 6h18a6 6 0 00-6-6h-6a6 6 0 00-6 6z"></path></svg>;
const LockClosedIcon = ({ className = "w-5 h-5" }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>;
const EyeIcon = ({ className = "w-5 h-5" }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>;
const EyeCloseIcon = ({ className = "w-5 h-5" }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M3.93 3.93l16.14 16.14"></path></svg>;

const ResetPassword: React.FC = () => {
  const navigate = useNavigate();
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (!resetToken) {
      setError('Reset token is required. Please check your email.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('http://localhost:3001/users/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resetToken, newPassword }),
      });
      const data = await response.json();
      if (response.ok) {
        setMessage(data.message || 'Password has been reset successfully!');
        setTimeout(() => navigate('/signin'), 2000);
      } else {
        setError(data.message || 'Failed to reset password. The token may be invalid or expired.');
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
        <div className="absolute -top-16 -left-16 w-48 h-48 rounded-full bg-blue-400/20 dark:bg-blue-500/20 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-24 -right-10 w-64 h-64 rounded-full bg-cyan-400/20 dark:bg-cyan-500/20 blur-3xl"></div>

        <div className="relative p-8 md:p-12">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="p-4 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full mb-6 shadow-lg">
                <LockKeyIcon />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent dark:from-white dark:to-gray-300">
              Set New Password
            </h1>
            <p className="mt-3 text-gray-600 dark:text-gray-400">
              Enter the code from your email and create a new password.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="resetToken" className="sr-only">Reset Token</label>
              <div className="relative group">
                 <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-500"><TokenIcon /></div>
                <input id="resetToken" type="text" value={resetToken} onChange={(e) => setResetToken(e.target.value)} placeholder="Enter code from email" required className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:ring-blue-500/30 dark:text-white" />
              </div>
            </div>
            
            <div>
              <label htmlFor="newPassword" className="sr-only">New Password</label>
              <div className="relative group">
                 <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-500"><LockClosedIcon /></div>
                <input id="newPassword" type={showPassword ? "text" : "password"} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="New Password" required className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-xl transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:ring-blue-500/30 dark:text-white" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-500 hover:text-blue-500"><EyeCloseIcon className={showPassword ? 'block' : 'hidden'} /><EyeIcon className={showPassword ? 'hidden' : 'block'} /></button>
              </div>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="sr-only">Confirm New Password</label>
              <div className="relative group">
                 <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-500"><LockClosedIcon /></div>
                <input id="confirmPassword" type={showConfirmPassword ? "text" : "password"} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm New Password" required className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-xl transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:ring-blue-500/30 dark:text-white" />
                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-500 hover:text-blue-500"><EyeCloseIcon className={showConfirmPassword ? 'block' : 'hidden'} /><EyeIcon className={showConfirmPassword ? 'hidden' : 'block'} /></button>
              </div>
            </div>
            
            {(message || error) && (
                <div className={`p-3 rounded-lg text-center text-sm ${error ? "bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200" : "bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200"}`}>
                    {error || message}
                </div>
            )}

            <button type="submit" disabled={loading} className="w-full px-6 py-3 text-lg font-semibold text-white bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl shadow-md transition-all duration-300 hover:from-blue-600 hover:to-cyan-600 hover:shadow-lg transform hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-blue-300/50 disabled:opacity-70 disabled:transform-none disabled:hover:shadow-md">
              {loading ? 'Resetting...' : 'Set New Password'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Return to{' '}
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

export default ResetPassword;