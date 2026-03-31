import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { RiExchangeFundsLine } from "react-icons/ri";
import { BiSupport } from "react-icons/bi";
import { TbRosetteDiscountCheckFilled } from "react-icons/tb";
import { FaShieldAlt, FaTruck, FaHeadset } from "react-icons/fa";
import { useContext } from "react";
import { userDataContext } from "../context/UserContext";

function OurPolicy() {
  const [isVisible, setIsVisible] = useState(false);
  const { userData } = useContext(userDataContext);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const handleCTA = () => {
    if (userData) {
      navigate("/collection");
    } else {
      navigate("/login");
    }
  };

  const policies = [
    {
      icon: RiExchangeFundsLine,
      title: "Easy Exchange Policy",
      description:
        "Hassle-free exchanges within 30 days - because your satisfaction matters most",
      gradient: "from-cyan-400 to-blue-400",
      iconColor: "text-cyan-400",
      bgColor: "bg-cyan-500/10",
      borderColor: "border-cyan-400/30",
      delay: "delay-100",
    },
    {
      icon: TbRosetteDiscountCheckFilled,
      title: "7-Day Return Policy",
      description:
        "Shop with complete confidence - easy returns with no questions asked",
      gradient: "from-blue-400 to-purple-400",
      iconColor: "text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-400/30",
      delay: "delay-300",
    },
    {
      icon: BiSupport,
      title: "24/7 Customer Support",
      description: "Round-the-clock assistance from our dedicated support team",
      gradient: "from-purple-400 to-pink-400",
      iconColor: "text-purple-400",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-400/30",
      delay: "delay-500",
    },
  ];

  const additionalFeatures = [
    {
      icon: FaShieldAlt,
      title: "Secure Payments",
      description: "Your transactions are protected with bank-level security",
    },
    {
      icon: FaTruck,
      title: "Fast Delivery",
      description: "Quick and reliable shipping to your doorstep",
    },
    {
      icon: FaHeadset,
      title: "Expert Guidance",
      description: "Get personalized recommendations from our style experts",
    },
  ];

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-l from-[#141414] to-[#0c2025] py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-400/3 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-blue-400/3 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-purple-400/3 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>

      <div className="relative w-full max-w-7xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Our <span className="text-white">Commitment</span>
            </h1>
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-500"></div>
          </div>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mb-6"></div>
          <p className="text-lg sm:text-xl text-gray-300 font-medium max-w-3xl mx-auto leading-relaxed">
            Customer-first policies designed with your satisfaction, security,
            and peace of mind at the heart of everything we do
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 mb-16">
          {policies.map((policy, index) => {
            const IconComponent = policy.icon;
            return (
              <div
                key={index}
                className={`group relative bg-gray-900/50 backdrop-blur-md border ${
                  policy.borderColor
                } rounded-2xl p-8 shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 ${
                  policy.delay
                } ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${policy.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`}
                ></div>
                <div
                  className={`relative w-20 h-20 ${policy.bgColor} rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}
                >
                  <IconComponent className={`w-10 h-10 ${policy.iconColor}`} />
                </div>
                <div className="relative text-center space-y-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors duration-300">
                    {policy.title}
                  </h3>
                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                    {policy.description}
                  </p>
                </div>
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-cyan-400/30 transition-all duration-300"></div>
              </div>
            );
          })}
        </div>

        <div
          className={`transition-all duration-1000 ease-out delay-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                BuyBuddy
              </span>
              ?
            </h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
              Experience the difference with our comprehensive suite of
              customer-centric services
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={index}
                  className="group bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 hover:bg-gray-800/50 hover:border-cyan-400/30 transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-sm sm:text-base group-hover:text-cyan-300 transition-colors duration-300">
                        {feature.title}
                      </h4>
                      <p className="text-gray-400 text-xs sm:text-sm group-hover:text-gray-300 transition-colors duration-300">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div
          className={`text-center mt-16 transition-all duration-1000 ease-out delay-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="bg-gradient-to-r from-cyan-900/30 to-blue-900/30 backdrop-blur-md border border-cyan-400/20 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
              Ready to Experience the Difference?
            </h3>
            <p className="text-gray-300 text-sm sm:text-base mb-6">
              Join thousands of satisfied customers who trust BuyBuddy for their
              shopping needs
            </p>
            <button
              onClick={handleCTA}
              className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/30"
            >
              Start Shopping Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OurPolicy;
