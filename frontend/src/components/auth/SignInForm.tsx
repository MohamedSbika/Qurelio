import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Label from "../../form/Label";
import Input from "../../form/input/InputField";
import Checkbox from "../../form/input/Checkbox";

// --- Icons (import them or define them here) ---
const MailIcon = ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
);

const LockClosedIcon = ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
);

// Eye icons with gray color
const EyeIcon = ({ className = "w-5 h-5 text-gray-500" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
);

const EyeCloseIcon = ({ className = "w-5 h-5 text-gray-500" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    </svg>
);

// Assuming these are correctly imported from your project structure
import { ChevronLeftIcon } from "../../icons";
import ThemeTogglerTwo from "../common/ThemeTogglerTwo";


export default function SignInForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError("Please fill in all required fields.");
      return;
    }
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch("http://localhost:3001/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (response.ok) {
        const { token, refreshToken, user, role } = data;
        localStorage.setItem("token", token);
        if (refreshToken) localStorage.setItem("refreshToken", refreshToken);
        localStorage.setItem("role", role);
        if (user) {
          localStorage.setItem("user", JSON.stringify(user));
          // Store full name for authoring comments
          const fullName = [firstName, lastName].filter(Boolean).join(" ");
          localStorage.setItem("userFullName", fullName);
        }
        if (isChecked) localStorage.setItem("rememberMe", "true");

        // --- Increment app access count for today in localStorage ---
        const today = new Date().toISOString().slice(0, 10);
        const activity = JSON.parse(localStorage.getItem("activity") || "{}");
        activity[today] = activity[today] || { access: 0, reports: 0 };
        activity[today].access += 1;
        localStorage.setItem("activity", JSON.stringify(activity));

        setMessage("Login successful! Redirecting...");
        setTimeout(() => navigate("/home"), 1500);
      } else {
        setError(data.message || "Login failed. Please try again.");
      }
    } catch (err) {
      setError(`An error occurred: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 dark:from-gray-900 dark:to-blue-900/50 p-4">
      <div className="relative w-full max-w-4xl bg-white/80 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl overflow-hidden shadow-2xl border border-white/20 dark:border-gray-700/50">
        
        <div className="absolute -top-10 -right-20 w-64 h-64 rounded-full bg-cyan-400/20 dark:bg-cyan-500/20 blur-3xl"></div>
        <div className="absolute -bottom-24 -left-16 w-56 h-56 rounded-full bg-blue-400/20 dark:bg-blue-500/20 blur-3xl animate-pulse"></div>

        <div className="flex flex-col lg:flex-row">
          <div className="w-full lg:w-1/2 p-8 lg:p-12 z-10">
            <div className="relative">
              <Link
                to="/"
                className="group inline-flex items-center mb-8 text-sm font-medium text-gray-600 transition-all hover:text-blue-500 dark:text-gray-400"
              >
                <ChevronLeftIcon className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" />
                Return to Home
              </Link>

              <div className="mb-10">
                <h1 className="mb-3 text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  Welcome Back
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  Sign in to access your dashboard.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    Email<span className="ml-1 text-blue-500">*</span>
                  </Label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-500 transition-colors">
                      <MailIcon />
                    </div>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:ring-blue-500/30 dark:text-white"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <Label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    Password<span className="ml-1 text-blue-500">*</span>
                  </Label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-500 transition-colors">
                      <LockClosedIcon />
                    </div>
                    <Input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-xl transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:ring-blue-500/30 dark:text-white"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-500 hover:text-blue-500 transition-colors"
                    >
                      {showPassword ? <EyeCloseIcon /> : <EyeIcon />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                     <Checkbox
                        id="rememberMe"
                        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                        checked={isChecked}
                        onChange={setIsChecked}
                     />
                     <label htmlFor="rememberMe" className="text-sm text-gray-600 dark:text-gray-300 cursor-pointer">Remember me</label>
                  </div>
                  <Link to="/forgot-password" className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 hover:underline">
                    Forgot password?
                  </Link>
                </div>

                {(error || message) && (
                  <div className={`p-3 rounded-lg text-center text-sm ${
                      error 
                      ? "bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200" 
                      : "bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200"
                  }`}>
                    {error || message}
                  </div>
                )}
                
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-6 py-3 text-lg font-semibold text-white bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl shadow-md transition-all duration-300 hover:from-blue-600 hover:to-cyan-600 hover:shadow-lg transform hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-blue-300/50 disabled:opacity-70 disabled:transform-none disabled:hover:shadow-none"
                >
                  {loading ? "Signing in..." : "Sign In"}
                </button>
              </form>

              <div className="mt-8 text-center">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Don't have an account?{" "}
                  <Link to="/signup" className="font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 hover:underline">
                    Sign Up
                  </Link>
                </p>
              </div>
            </div>
          </div>

          <div className="hidden lg:block w-1/2 bg-gradient-to-br from-blue-500 to-cyan-600 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-[url('/pattern.svg')] bg-cover"></div>
            <div className="absolute inset-0 flex items-center justify-center p-12">
              <div className="relative z-10 max-w-md space-y-8 text-center">
                <h2 className="text-4xl font-bold text-white leading-tight">
                  Quality Management, Simplified
                </h2>
                <p className="text-lg text-white/90 leading-relaxed">
                  Access your personalized dashboard to monitor quality metrics and improve processes.
                </p>
                <div className="flex justify-center">
                  <div className="w-32 h-1 bg-white/50 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ThemeTogglerTwo/>
    </div>
  );
};