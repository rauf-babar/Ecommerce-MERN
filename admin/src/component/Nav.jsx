import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import axios from "axios";
import { authDataContext } from "../context/AuthContext";
import { adminDataContext } from "../context/AdminContext";

function Nav() {
  let navigate = useNavigate();

  let { serverUrl } = useContext(authDataContext);
  let { getAdmin } = useContext(adminDataContext);

  const logout = async () => {
    try {
      const result = await axios.get(serverUrl + "/api/auth/logout", {
        withCredentials: true,
      });
      console.log(result.data);
      getAdmin();
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-full h-16 md:h-20 fixed top-0 z-50 px-4 sm:px-6 md:px-8 lg:px-12 flex items-center justify-between 
      bg-gradient-to-l from-[#141414] to-[#0c2025] text-white shadow-lg shadow-black/20 border-b border-gray-800/50">
      
      {/* Logo and Title */}
      <div
        className="flex items-center gap-2 sm:gap-3 cursor-pointer"
        onClick={() => navigate("/")}
      >
        <img src={logo} alt="BuyBuddy Logo" className="w-10 h-10 sm:w-12 sm:h-12 object-contain" />
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold font-[Poppins] tracking-wide text-white">
          BuyBuddy
        </h1>
      </div>

      {/* Logout Button */}
      <button
        className="text-base sm:text-lg font-semibold px-4 sm:px-6 py-2 rounded-xl 
          bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 
          transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-gray-700/25 
          border border-gray-600/50 cursor-pointer"
        onClick={logout}
      >
        Logout
      </button>
    </div>
  );
}

export default Nav;

