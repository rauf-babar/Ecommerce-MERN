import React, { useState, useContext, useEffect } from "react";
import Logo from "../assets/logo.png";
import Google from "../assets/google.png";
import { useNavigate } from "react-router-dom";
import { FaRegEye } from "react-icons/fa";
import { LuEyeClosed } from "react-icons/lu";
import { authDataContext } from "../context/authContext";
import { userDataContext } from "../context/UserContext";
import axios from "axios";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../utils/Firebase";

function Registration() {
  const [show, setShow] = useState(false);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [userError, setUserError] = useState("");

  const { serverUrl } = useContext(authDataContext);
  const { getCurrentUser } = useContext(userDataContext);
  const navigate = useNavigate();

  // Animation on mount
  useEffect(() => {
    setIsVisible(true);
  }, []);

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleSignup = async (e) => {
    e.preventDefault();
    setEmailError("");
    setPasswordError("");
    setUserError("");
    setIsLoading(true);

    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email.");
      setIsLoading(false);
      return;
    }

    if (password.length < 8) {
      setPasswordError("Password must be at least 8 characters.");
      setIsLoading(false);
      return;
    }

    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/registration`,
        { name, email, password },
        { withCredentials: true }
      );
      console.log(result.data);
      getCurrentUser();
      navigate("/");
    } catch (error) {
      const msg = error.response?.data?.message || "Registration failed";

      if (msg.toLowerCase().includes("email")) {
        setEmailError(msg);
      } else if (msg.toLowerCase().includes("password")) {
        setPasswordError(msg);
      } else {
        setUserError(msg);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const googleSignup = async () => {
    setIsLoading(true);
    try {
      const response = await signInWithPopup(auth, provider);
      const user = response.user;
      const result = await axios.post(
        `${serverUrl}/api/auth/googlelogin`,
        { name: user.displayName, email: user.email },
        { withCredentials: true }
      );
      console.log(result.data);
      getCurrentUser();
      navigate("/");
    } catch (error) {
      console.log(error);
      setUserError("Google signup failed");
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
      <div
        className={`w-full h-20 md:h-16 flex items-center justify-start px-4 md:px-8 gap-3 z-10 transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        } mt-0`}
      >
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

      {/* Title Section */}
      <div
        className={`w-full h-20 md:h-24 flex items-center justify-center flex-col gap-2 z-10 transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{ transitionDelay: "200ms" }}
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
          Join{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            BuyBuddy
          </span>
        </h2>
        <p className="text-gray-300 text-base mb-6 md:text-lg font-medium">
          Create your account and start shopping today
        </p>
      </div>

      {/* Main Form Container */}
      <div
        className={`relative w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-3xl 
        bg-gradient-to-br from-[#1a1a1a]/70 via-[#0f1f24]/70 to-[#1a1a1a]/70 
        border border-gray-700/50 backdrop-blur-xl rounded-3xl shadow-2xl shadow-black/40 
        p-8 sm:p-10 md:p-12 lg:p-8 flex flex-col items-center justify-center z-10 
        transition-all duration-1000 ease-out ${
          isVisible
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-8 scale-95"
        }`}
        style={{ transitionDelay: "400ms" }}
      >
        {/* Decorative top border */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent rounded-t-3xl"></div>

        <form
          onSubmit={handleSignup}
          className="w-full flex flex-col items-center justify-start gap-6 sm:gap-8 md:gap-10"
        >
          {/* Google Signup Button */}
          <button
            type="button"
            onClick={googleSignup}
            disabled={isLoading}
            className={`w-full h-14 sm:h-16 md:h-16 bg-gray-800/60 border border-gray-600/50 rounded-xl shadow-lg flex items-center justify-center gap-3 text-lg sm:text-xl font-semibold cursor-pointer transition-all duration-300 transform hover:scale-[1.01] hover:shadow-lg hover:shadow-gray-700/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${
              isLoading ? "animate-pulse" : ""
            }`}
          >
            <img src={Google} alt="Google logo" className="w-6 h-6" />
            Sign up with Google
          </button>

          {/* OR Separator */}
          <div className="w-full flex items-center justify-center gap-4">
            <div className="flex-grow h-px bg-gray-700/50"></div>
            <span className="text-gray-400 text-sm font-medium">OR</span>
            <div className="flex-grow h-px bg-gray-700/50"></div>
          </div>

          {/* Name Input */}
          <div className="w-full flex flex-col gap-2 relative">
            <label
              htmlFor="name"
              className="text-gray-300 text-sm md:text-base font-medium mb-1"
            >
              Full Name
            </label>
            <div className="relative">
              <input
                id="name"
                type="text"
                className="w-full h-14 sm:h-16 md:h-18 border-2 transition-all duration-300 rounded-xl shadow-lg bg-gray-800/60 placeholder-gray-500 px-5 sm:px-6 md:px-8 font-medium text-white text-base md:text-lg focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400 hover:border-gray-500 border-gray-600/60"
                placeholder="Enter your full name"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setUserError("");
                }}
              />
              {/* Subtle focus ring */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400/10 to-blue-400/10 opacity-0 transition-opacity duration-300 pointer-events-none focus-within:opacity-100"></div>
            </div>
          </div>

          {/* Email Input */}
          <div className="w-full flex flex-col gap-2 relative">
            <label
              htmlFor="email"
              className="text-gray-300 text-sm md:text-base font-medium mb-1"
            >
              Email Address
            </label>
            <div className="relative">
              <input
                id="email"
                type="email"
                className={`w-full h-14 sm:h-16 md:h-18 border-2 transition-all duration-300 rounded-xl shadow-lg bg-gray-800/60 placeholder-gray-500 px-5 sm:px-6 md:px-8 font-medium text-white text-base md:text-lg focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400 hover:border-gray-500 ${
                  emailError ? "border-red-500/70" : "border-gray-600/60"
                }`}
                placeholder="Enter your email address"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError("");
                  setUserError("");
                }}
              />
              {/* Subtle focus ring */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400/10 to-blue-400/10 opacity-0 transition-opacity duration-300 pointer-events-none focus-within:opacity-100"></div>
            </div>
            {emailError && (
              <p className="text-red-400 text-sm md:text-base animate-in slide-in-from-left-2 duration-300 mt-1">
                {emailError}
              </p>
            )}
          </div>

          {/* Password Input */}
          <div className="w-full flex flex-col gap-2 relative">
            <label
              htmlFor="password"
              className="text-gray-300 text-sm md:text-base font-medium mb-1"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={show ? "text" : "password"}
                className={`w-full h-14 sm:h-16 md:h-18 border-2 transition-all duration-300 rounded-xl shadow-lg bg-gray-800/60 placeholder-gray-500 px-5 sm:px-6 md:px-8 pr-14 sm:pr-16 font-medium text-white text-base md:text-lg focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400 hover:border-gray-500 ${
                  passwordError ? "border-red-500/70" : "border-gray-600/60"
                }`}
                placeholder="Create a strong password"
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordError("");
                  setUserError("");
                }}
              />
              {/* Eye icon */}
              <button
                type="button"
                className="absolute right-4 sm:right-5 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-cyan-400 transition-colors duration-200"
                onClick={() => setShow(!show)}
                aria-label={show ? "Hide password" : "Show password"}
              >
                {show ? (
                  <FaRegEye className="w-5 h-5 md:w-6 md:h-6" />
                ) : (
                  <LuEyeClosed className="w-5 h-5 md:w-6 md:h-6" />
                )}
              </button>
              {/* Subtle focus ring */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400/10 to-blue-400/10 opacity-0 transition-opacity duration-300 pointer-events-none focus-within:opacity-100"></div>
            </div>
            {passwordError && (
              <p className="text-red-400 text-sm md:text-base animate-in slide-in-from-left-2 duration-300 mt-1">
                {passwordError}
              </p>
            )}
          </div>

          {/* Create Account Button */}
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full h-14 sm:h-16 md:h-18 bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-700 hover:to-blue-800 rounded-xl flex items-center justify-center text-lg sm:text-xl font-semibold cursor-pointer transition-all duration-300 transform hover:scale-[1.01] hover:shadow-lg hover:shadow-cyan-500/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none border border-cyan-500/40 ${
              isLoading ? "animate-pulse" : ""
            }`}
          >
            {isLoading ? (
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 md:w-6 md:h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Creating Account...</span>
              </div>
            ) : (
              "Create Account"
            )}
          </button>

          {/* General Error Message */}
          {userError && (
            <div className="w-full bg-red-500/10 border border-red-500/30 rounded-xl p-4 md:p-5 animate-in slide-in-from-bottom-2 duration-300">
              <p className="text-red-400 text-sm md:text-base text-center font-medium">
                {userError}
              </p>
            </div>
          )}

          {/* Login Link */}
          <p className="flex flex-col sm:flex-row gap-1 sm:gap-2 w-full justify-center text-gray-400 text-sm md:text-base">
            Already have an account?
            <span
              className="text-cyan-400 hover:text-cyan-300 font-semibold cursor-pointer transition-colors duration-200"
              onClick={() => navigate("/login")}
            >
              Login here
            </span>
          </p>
        </form>
      </div>

      {/* Footer Decorative Element */}
      <div className="flex-1 flex items-end justify-center pb-8 z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-1 bg-gradient-to-r from-transparent via-gray-600/50 to-transparent rounded-full"></div>
          <div className="w-2 h-2 bg-gray-600/50 rounded-full"></div>
          <div className="w-8 h-1 bg-gradient-to-r from-transparent via-gray-600/50 to-transparent rounded-full"></div>
        </div>
      </div>

      {/* Custom CSS for additional animations */}
      <style jsx>{`
        @keyframes float-slow {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }
        @keyframes float-medium {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        @keyframes float-fast {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-5px);
          }
        }
        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }
        .animate-float-medium {
          animation: float-medium 4s ease-in-out infinite;
        }
        .animate-float-fast {
          animation: float-fast 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

export default Registration;
