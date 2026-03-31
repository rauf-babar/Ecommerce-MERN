import React, { useContext, useState, useEffect, useRef } from "react";
import logo from "../assets/logo.png";
import { IoSearch, IoClose, IoMenu } from "react-icons/io5";
import { FaUserCircle, FaShoppingCart } from "react-icons/fa";
import { userDataContext } from "../context/UserContext";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { authDataContext } from "../context/authContext";
import { shopDataContext } from "../context/ShopContext";

function Nav() {
  let { getCurrentUser, userData } = useContext(userDataContext);
  let {showSearch, setShowSearch, search, setSearch, triggerGlobalSearch, clearGlobalSearch, getCartCount} = useContext(shopDataContext)
  let [showProfile, setShowProfile] = useState(false);
  let [showMobileMenu, setShowMobileMenu] = useState(false);
  let { serverUrl } = useContext(authDataContext);

  let navigate = useNavigate();
  let location = useLocation();

  const profileRef = useRef(null);
  const searchRef = useRef(null);
  const mobileMenuRef = useRef(null);

   const isOnCollectionsPage = location.pathname === '/collection';

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearch(false);
      }
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target)
      ) {
        setShowMobileMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    try {
      const result = await axios.get(serverUrl + "/api/auth/logout", {
        withCredentials: true,
      });
      console.log(result.data);
      getCurrentUser();
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

 const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value); 
    
    if (isOnCollectionsPage) {
      triggerGlobalSearch(value);
    }
  };

  const handleSearchSubmit = (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      if (search.trim()) {
        triggerGlobalSearch(search.trim());
        
        if (!isOnCollectionsPage) {
          navigate('/collection');
        }
        
        setShowSearch(false); 
      }
    }
  };

  const handleCloseSearch = () => {
    setShowSearch(false);
    if (!isOnCollectionsPage) {
      setSearch('');
      clearGlobalSearch();
    }
  };

  const navLinks = [
    { name: "HOME", path: "/" },
    { name: "COLLECTIONS", path: "/collection" },
    { name: "ABOUT", path: "/about" },
    { name: "CONTACT", path: "/contact" },
  ];

  return (
    <div className="w-full h-16 md:h-20 fixed top-0 z-50 px-4 sm:px-6 md:px-8 lg:px-12 flex items-center justify-between bg-gradient-to-l from-[#141414] to-[#0c2025] text-white shadow-lg shadow-black/20 border-b border-gray-800/50">
      <div
        className="flex items-center gap-2 sm:gap-3 cursor-pointer"
        onClick={() => navigate("/")}
      >
        <img
          src={logo}
          alt="BuyBuddy Logo"
          className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
        />
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold font-[Poppins] tracking-wide text-white">
          BuyBuddy
        </h1>
      </div>

      <div className="hidden lg:flex flex-grow justify-center">
        <ul className="flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <li
              key={link.name}
              className="relative text-base font-medium text-gray-300 hover:text-white transition-all duration-300 cursor-pointer group"
              onClick={() => navigate(link.path)}
            >
              {link.name}
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center gap-4 sm:gap-5 md:gap-6">
        <button
          className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 relative z-20 cursor-pointer"
          onClick={() => setShowSearch((prev) => !prev)}
          aria-label="Toggle search bar"
        >
          {showSearch ? (
            <IoClose className="w-7 h-7 sm:w-8 sm:h-8" />
          ) : (
            <IoSearch className="w-7 h-7 sm:w-8 sm:h-8" />
          )}
        </button>

        <div className="relative" ref={profileRef}>
          <button
            className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 relative z-20 cursor-pointer"
            onClick={() => setShowProfile((prev) => !prev)}
            aria-label="Toggle profile menu"
          >
            {!userData ? (
              <FaUserCircle className="w-7 h-7 sm:w-8 sm:h-8" />
            ) : (
              <div className="w-8 h-8 sm:w-9 sm:h-9 bg-cyan-600 text-white rounded-full flex items-center justify-center text-lg font-semibold uppercase shadow-md">
                {userData.name.slice(0, 1)}
              </div>
            )}
          </button>

          {showProfile && (
            <div className="absolute top-full right-0 mt-3 w-48 sm:w-56 bg-gray-900/95 border border-gray-700/50 backdrop-blur-md rounded-lg shadow-xl overflow-hidden animate-fade-in-down z-30">
              <ul className="py-2 text-sm sm:text-base">
                {!userData && (
                  <li
                    className="px-4 py-2 hover:bg-gray-800/70 cursor-pointer transition-colors duration-200"
                    onClick={() => {
                      navigate("/login");
                      setShowProfile(false);
                    }}
                  >
                    Login
                  </li>
                )}
                {userData && (
                  <li
                    className="px-4 py-2 hover:bg-gray-800/70 cursor-pointer transition-colors duration-200"
                    onClick={() => {
                      handleLogout();
                      setShowProfile(false);
                    }}
                  >
                    Logout
                  </li>
                )}
                <li className="px-4 py-2 hover:bg-gray-800/70 cursor-pointer transition-colors duration-200">
                  Orders
                </li>
                <li
                  className="px-4 py-2 hover:bg-gray-800/70 cursor-pointer transition-colors duration-200"
                  onClick={() => {
                    () => navigate("/about");
                  }}
                >
                  About
                </li>
              </ul>
            </div>
          )}
        </div>

        <button
          className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 relative hidden md:block"
          aria-label="View shopping cart"
          onClick={() => {
                navigate("/cart");
                setShowMobileMenu(false);
              }}
        >
          <FaShoppingCart className="w-7 h-7 sm:w-8 sm:h-8" />
          <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold border-2 border-gray-900">
            {getCartCount()}
          </span>
        </button>

        <button
          className="lg:hidden text-gray-300 hover:text-cyan-400 transition-colors duration-300 relative z-20"
          onClick={() => setShowMobileMenu((prev) => !prev)}
          aria-label="Toggle mobile menu"
        >
          {showMobileMenu ? (
            <IoClose className="w-8 h-8" />
          ) : (
            <IoMenu className="w-8 h-8 cursor-pointer" />
          )}
        </button>
      </div>

      {showSearch && (
        <div
          ref={searchRef}
          className="absolute top-0 left-0 w-full h-full bg-gray-900/90 backdrop-blur-md flex items-center justify-center px-4 sm:px-6 md:px-8 animate-fade-in z-40"
        >
          <div className="relative w-full max-w-xl">
            <input
              type="text"
              value={search}
              onChange={handleSearchChange}
              onKeyPress={handleSearchSubmit}
              className="w-full h-12 sm:h-14 bg-gray-800/70 rounded-full px-6 sm:px-8 pr-16 text-white text-lg placeholder-gray-400 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all duration-300"
              placeholder="Search products ..."
              autoFocus
            />
            <button
              onClick={handleSearchSubmit}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-cyan-400 transition-colors duration-300"
              aria-label="Search"
            >
              <IoSearch className="w-6 h-6 sm:w-7 sm:h-7" />
            </button>
          </div>
          <button
            className="absolute right-6 sm:right-8 text-gray-400 hover:text-white transition-colors duration-300"
            onClick={handleCloseSearch}
            aria-label="Close search bar"
          >
            <IoClose className="w-6 h-6 sm:w-7 sm:h-7" />
          </button>
        </div>
      )}

      {showMobileMenu && (
        <div
          ref={mobileMenuRef}
          className="lg:hidden fixed inset-0 bg-gray-900/95 backdrop-blur-md flex flex-col items-center justify-center space-y-8 animate-fade-in z-40"
        >
          <button
            className="absolute top-6 right-6 text-gray-300 hover:text-cyan-400 transition-colors duration-300"
            onClick={() => setShowMobileMenu(false)}
            aria-label="Close mobile menu"
          >
            <IoClose className="w-10 h-10 cursor-pointer" />
          </button>
          <ul className="flex flex-col items-center space-y-6">
            {navLinks.map((link) => (
              <li
                key={link.name}
                className="text-3xl font-bold text-white hover:text-cyan-400 transition-colors duration-300 cursor-pointer"
                onClick={() => {
                  navigate(link.path);
                  setShowMobileMenu(false);
                }}
              >
                {link.name}
              </li>
            ))}
          </ul>
          <div className="flex flex-col items-center gap-4 mt-8">
            {!userData ? (
              <button
                className="text-xl font-semibold text-gray-300 hover:text-white transition-colors duration-300"
                onClick={() => {
                  navigate("/login");
                  setShowMobileMenu(false);
                }}
              >
                Login
              </button>
            ) : (
              <button
                className="text-xl font-semibold text-gray-300 hover:text-white transition-colors duration-300"
                onClick={() => {
                  handleLogout();
                  setShowMobileMenu(false);
                }}
              >
                Logout
              </button>
            )}
            <button
              className="text-xl font-semibold text-gray-300 hover:text-white transition-colors duration-300"
              onClick={() => {
                navigate("/cart");
                setShowMobileMenu(false);
              }}
            >
              Cart <FaShoppingCart className="inline-block ml-2 w-5 h-5" />
              <span className="relative -top-8 -right-16 w-5 h-5 bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold border-2 border-gray-900">
                {getCartCount()}
              </span>
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fade-in-down {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fade-in-down {
          animation: fade-in-down 0.3s ease-out forwards;
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

export default Nav;

