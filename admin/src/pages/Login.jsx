import React, { useContext, useState, useEffect } from "react";
import Logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";
import { FaRegEye } from "react-icons/fa";
import { LuEyeClosed } from "react-icons/lu";
import axios from "axios";
import { authDataContext } from "../context/AuthContext";
import { adminDataContext } from "../context/AdminContext";

function Login() {
  const [show, setShow] = useState(false);
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [userError, setUserError] = useState("");

  const navigate = useNavigate();
  const { serverUrl } = useContext(authDataContext);
  const { adminData, getAdmin } = useContext(adminDataContext);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setEmailError("");
    setPasswordError("");
    setUserError("");
    setIsLoading(true);

    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email");
      setIsLoading(false);
      return;
    }

    if (password.length < 8) {
      setPasswordError("Password must be at least 8 characters");
      setIsLoading(false);
      return;
    }

    try {
      const result = await axios.post(
        serverUrl + "/api/auth/adminlogin",
        { email, password },
        { withCredentials: true }
      );

      console.log("Login success:", result.data);
      getAdmin();
      navigate("/");
    } catch (error) {
      const msg = error.response?.data?.message || "Login failed";

      if (msg.toLowerCase().includes("password")) {
        setPasswordError(msg);
      } else if (msg.toLowerCase().includes("email")) {
        setEmailError(msg);
      } else {
        setUserError(msg);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-l from-[#141414] to-[#0c2025] text-white flex flex-col items-center relative overflow-hidden p-4 sm:p-6 md:p-2">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-400/10 rounded-full blur-2xl animate-float-medium delay-1000"></div>
        <div className="absolute top-3/4 left-1/4 w-48 h-48 bg-purple-400/10 rounded-full blur-xl animate-float-fast delay-2000"></div>
        <div className="absolute top-1/2 right-1/2 w-56 h-56 bg-teal-400/10 rounded-full blur-2xl animate-float-slow delay-3000"></div>
      </div>

      {/* Header Section - Fixed logo top space */}
      <div className={`w-full h-20 md:h-16 flex items-center justify-start px-4 md:px-8 gap-3 z-10 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'} mt-0`}>
        <img 
          className="w-12 h-12 md:w-16 md:h-16 object-contain cursor-pointer" 
          src={Logo} 
          alt="BuyBuddy Logo" 
          style={{ marginTop: 0 }}
        />
        <h1 className="text-2xl md:text-3xl font-bold font-[Poppins] tracking-wide text-white cursor-pointer">
          BuyBuddy
        </h1>
      </div>

      {/* Title Section - Added space below */}
      <div className={`w-full h-20 md:h-24 flex items-center justify-center flex-col gap-2 z-10 text-center transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'} mb-6`} style={{ transitionDelay: '200ms' }}>
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
          Admin <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Login</span>
        </h2>
        <p className="text-gray-300 text-base md:text-lg font-medium">
          Welcome back, secure access to your dashboard
        </p>
      </div>

      {/* Login Form */}
      <div className={`relative w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-3xl 
        bg-gradient-to-br from-[#1a1a1a]/70 via-[#0f1f24]/70 to-[#1a1a1a]/70 
        border border-gray-700/50 backdrop-blur-xl rounded-3xl shadow-2xl shadow-black/40 
        p-8 sm:p-10 md:p-12 lg:p-12 flex flex-col items-center justify-center z-10 
        transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'}`} style={{ transitionDelay: '400ms' }}>
        
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent rounded-t-3xl"></div>
        
        <form onSubmit={handleAdminLogin} className="w-full flex flex-col items-center justify-start gap-6 sm:gap-8 md:gap-6">
          {/* Email */}
          <div className="w-full flex flex-col gap-2 relative">
            <label htmlFor="email" className="text-gray-300 text-sm md:text-base font-medium mb-1">
              Email Address
            </label>
            <div className="relative">
              <input
                id="email"
                type="email"
                className={`w-full h-12 sm:h-14 md:h-16 border-2 rounded-xl shadow-lg bg-gray-800/60 placeholder-gray-500 px-6 font-medium text-white text-base md:text-lg focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400 hover:border-gray-500 ${emailError ? 'border-red-500/70' : 'border-gray-600/60'}`}
                placeholder="Enter your email address"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError('');
                  setUserError('');
                }}
              />
            </div>
            {emailError && (
              <p className="text-red-400 text-sm md:text-base mt-1">{emailError}</p>
            )}
          </div>

          {/* Password */}
          <div className="w-full flex flex-col gap-2 relative">
            <label htmlFor="password" className="text-gray-300 text-sm md:text-base font-medium mb-1">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={show ? "text" : "password"}
                className={`w-full h-12 sm:h-14 md:h-16 border-2 rounded-xl shadow-lg bg-gray-800/60 placeholder-gray-500 px-6 pr-14 font-medium text-white text-base md:text-lg focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400 hover:border-gray-500 ${passwordError ? 'border-red-500/70' : 'border-gray-600/60'}`}
                placeholder="Enter your password"
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordError('');
                  setUserError('');
                }}
              />
              <button
                type="button"
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-cyan-400"
                onClick={() => setShow(!show)}
              >
                {show ? <FaRegEye className="w-5 h-5" /> : <LuEyeClosed className="w-5 h-5" />}
              </button>
            </div>
            {passwordError && (
              <p className="text-red-400 text-sm md:text-base mt-1">{passwordError}</p>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full h-14 sm:h-16 md:h-18 bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-700 hover:to-blue-800 rounded-xl text-lg sm:text-xl font-semibold transition-all duration-300 hover:scale-[1.01] hover:shadow-lg hover:shadow-cyan-500/30 disabled:opacity-50 disabled:cursor-not-allowed border border-cyan-500/40 ${isLoading ? 'animate-pulse' : ''}`}
          >
            {isLoading ? (
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Authenticating...</span>
              </div>
            ) : (
              "Access Dashboard"
            )}
          </button>

          {userError && (
            <div className="w-full bg-red-500/10 border border-red-500/30 rounded-xl p-4">
              <p className="text-red-400 text-sm md:text-base text-center font-medium">{userError}</p>
            </div>
          )}

          <div className="text-center mt-4">
            <p className="text-gray-500 text-xs md:text-sm">
              Protected by enterprise-grade security
            </p>
          </div>
        </form>
      </div>

      {/* Footer */}
      <div className="flex-1 flex items-end justify-center pb-8 z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-1 bg-gradient-to-r from-transparent via-gray-600/50 to-transparent rounded-full"></div>
          <div className="w-2 h-2 bg-gray-600/50 rounded-full"></div>
          <div className="w-8 h-1 bg-gradient-to-r from-transparent via-gray-600/50 to-transparent rounded-full"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes float-medium {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes float-fast {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        .animate-float-slow { animation: float-slow 6s ease-in-out infinite; }
        .animate-float-medium { animation: float-medium 4s ease-in-out infinite; }
        .animate-float-fast { animation: float-fast 2s ease-in-out infinite; }
      `}</style>
    </div>
  );
}

export default Login;
