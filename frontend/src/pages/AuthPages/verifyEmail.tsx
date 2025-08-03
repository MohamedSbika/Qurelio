import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const VerifyEmail: React.FC = () => {
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const navigate = useNavigate();
  const location = useLocation();
  const email = (location.state as { email: string })?.email || "";

  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0]?.focus();
    }
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1]?.focus();
    }

    setError("");
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpString = otp.join("");

    if (otpString.length !== 6) {
      setError("Please enter a complete 6-digit code.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch("http://localhost:3001/users/verify-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, otp: otpString }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Email verified successfully!");
        setTimeout(() => navigate("/signin"), 1500);
      } else {
        setError(data.message || "Invalid verification code.");
      }
    } catch (error) {
      setError("Failed to verify email. Please try again later.");
      console.error("Verification error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = () => {
    // Add resend logic here
    alert(`Verification code resent to ${email}`);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-blue-50 p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm p-8 border border-blue-100">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-blue-800 mb-2">Verify Your Email</h1>
          <p className="text-blue-600 mb-6">
            We've sent a 6-digit code to <span className="font-medium">{email}</span>
          </p>
          
          <form onSubmit={handleSubmit}>
            <div className="flex justify-center space-x-3 mb-8">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-12 h-14 text-2xl text-center border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-300"
                  autoFocus={index === 0}
                />
              ))}
            </div>

            {error && (
              <p className="text-red-500 text-sm mb-4">{error}</p>
            )}
            {message && (
              <p className="text-green-600 text-sm mb-4">{message}</p>
            )}

            <button
              type="submit"
              disabled={loading || otp.join("").length !== 6}
              className={`w-full py-3 px-4 rounded-lg font-medium text-white mb-4 ${
                loading || otp.join("").length !== 6
                  ? "bg-blue-300 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {loading ? "Verifying..." : "Verify Email"}
            </button>
          </form>

          <div className="text-center text-sm text-blue-600">
            <p className="mb-2">Didn't receive a code?</p>
            <button
              onClick={handleResend}
              className="font-medium hover:text-blue-800 hover:underline"
            >
              Resend Code
            </button>
          </div>

          <div className="mt-6 pt-4 border-t border-blue-100 text-center">
            <button className="text-sm text-blue-600 hover:text-blue-800 hover:underline">
              Change Email Address
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;