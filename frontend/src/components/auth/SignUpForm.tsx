import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Label from "../../form/Label";
import Input from "../../form/input/InputField";
import Checkbox from "../../form/input/Checkbox";

// --- Icons (assuming they are in /icons or defined here) ---
import { ChevronLeftIcon, EyeCloseIcon, EyeIcon } from "../../icons";
import ThemeTogglerTwo from "../common/ThemeTogglerTwo";

const UserIcon = ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
);

const MailIcon = ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
);

const LockClosedIcon = ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
);

export default function SignUpForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    firstName: "",
    lastName: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedRole, setSelectedRole] = useState("");
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setMessage("");
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { firstName, lastName, email, password } = formData;
    if (!firstName || !lastName || !email || !password) {
      setError("Please fill in all required fields.");
      return;
    }
    if (!selectedRole) {
      setError("Please select a role to continue.");
      return;
    }
    if (!isChecked) {
      setError("You must agree to the Terms of Service and Privacy Policy.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch(`http://localhost:3001/users/register_${selectedRole.replace(' ', '_')}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (response.ok) {
        localStorage.setItem("userEmail", formData.email);
        if (data.token) localStorage.setItem("token", data.token);
        // Store full name for authoring comments
        const fullName = [formData.firstName, formData.lastName].filter(Boolean).join(" ");
        localStorage.setItem("userFullName", fullName);
        setMessage("Signup successful! Please check your email for verification.");
        alert("Sign up successful!");
        navigate("/verify-email", { state: { email: formData.email } });
      } else {
        setError(data.message || "Signup failed. Please try again.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setLoading(false);
    }
  };
  
  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setShowDropdown(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 dark:from-gray-900 dark:to-blue-900/50 p-4">
      <div className="relative w-full max-w-4xl bg-white/80 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl overflow-hidden shadow-2xl border border-white/20 dark:border-gray-700/50">
        
        <div className="absolute -top-10 -right-20 w-64 h-64 rounded-full bg-cyan-400/20 dark:bg-cyan-500/20 blur-3xl"></div>
        <div className="absolute -bottom-24 -left-16 w-56 h-56 rounded-full bg-blue-400/20 dark:bg-blue-500/20 blur-3xl animate-pulse"></div>

        <div className="flex flex-col lg:flex-row">
          <div className="w-full lg:w-1/2 p-8 lg:p-12 z-10">
            <div className="relative">
              <Link to="/" className="group inline-flex items-center mb-8 text-sm font-medium text-gray-600 transition-all hover:text-blue-500 dark:text-gray-400">
                <ChevronLeftIcon className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" />
                Return to Home
              </Link>

              <div className="mb-10">
                <h1 className="mb-3 text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  Create Your Account
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  Join our platform to start managing quality.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">First Name<span className="ml-1 text-blue-500">*</span></Label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-500"><UserIcon/></div>
                      <Input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:ring-blue-500/20" placeholder="John"/>
                    </div>
                  </div>

                  <div>
                    <Label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Last Name<span className="ml-1 text-blue-500">*</span></Label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-500"><UserIcon/></div>
                      <Input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:ring-blue-500/20" placeholder="Doe"/>
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <Label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Email<span className="ml-1 text-blue-500">*</span></Label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-500"><MailIcon/></div>
                      <Input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:ring-blue-500/20" placeholder="your@email.com"/>
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <Label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Password<span className="ml-1 text-blue-500">*</span></Label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-500"><LockClosedIcon/></div>
                      <Input type={showPassword ? "text" : "password"} name="password" value={formData.password} onChange={handleChange} className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-xl transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:ring-blue-500/20" placeholder="••••••••"/>
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-500 hover:text-blue-500"><EyeCloseIcon className={showPassword ? 'block' : 'hidden'} /><EyeIcon className={showPassword ? 'hidden' : 'block'} /></button>
                    </div>
                  </div>
                  
                  <div className="md:col-span-2">
                    <Label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Select Your Role<span className="ml-1 text-blue-500">*</span></Label>
                    <div className="relative" ref={dropdownRef}>
                      <button type="button" onClick={() => setShowDropdown(!showDropdown)} className="w-full flex justify-between items-center px-4 py-3 text-left bg-white dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 rounded-xl transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200">
                        <span className="text-gray-800 dark:text-gray-200">{selectedRole || "Choose a role"}</span>
                        <svg className={`w-5 h-5 ml-2 transition-transform duration-300 text-gray-500 ${showDropdown ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                      </button>
                      {showDropdown && (
                        <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-700 rounded-xl shadow-xl overflow-hidden border dark:border-gray-600">
                            {["Employee", "Quality Manager", "Auditor", 'Tech Manager', 'Top Management'].map((role) => (
                              <button key={role} type="button" onClick={() => handleRoleSelect(role)} className={`w-full px-4 py-3 text-left transition-all duration-200 ${selectedRole === role ? "bg-blue-500 text-white" : "hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200"}`}>
                                {role}
                              </button>
                            ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <div className="flex items-start gap-3">
                      <Checkbox id="terms" className="h-5 w-5 rounded mt-0.5 border-gray-300 text-blue-600 focus:ring-blue-500" checked={isChecked} onChange={setIsChecked} />
                      <label htmlFor="terms" className="text-sm text-gray-600 dark:text-gray-300">
                        I agree to the{" "}
                        <span className="text-blue-600 hover:underline cursor-pointer">Terms of Service</span> and{" "}
                        <span className="text-blue-600 hover:underline cursor-pointer">Privacy Policy</span>.
                      </label>
                    </div>
                  </div>
                </div>

                {(error || message) && (
                  <div className={`p-3 rounded-lg text-center text-sm ${error ? "bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200" : "bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200"}`}>
                    {error || message}
                  </div>
                )}

                <button type="submit" disabled={loading} className="w-full px-6 py-3 text-lg font-semibold text-white bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl shadow-md transition-all duration-300 hover:from-blue-600 hover:to-cyan-600 hover:shadow-lg transform hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-blue-300/50 disabled:opacity-70 disabled:transform-none disabled:hover:shadow-none">
                  {loading ? "Processing..." : "Create Account"}
                </button>
              </form>

              <div className="mt-8 text-center">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Already have an account?{" "}
                  <Link to="/signin" className="font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 hover:underline">
                    Sign In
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
                  Elevate Your Quality Standards
                </h2>
                <p className="text-lg text-white/90 leading-relaxed">
                  Join our platform to streamline your quality management processes with innovative tools and analytics.
                </p>
                <div className="flex justify-center">
                  <div className="w-32 h-1 bg-white/50 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <ThemeTogglerTwo/> */}
      
    </div>
  );
}