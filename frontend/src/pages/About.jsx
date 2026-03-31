import React, { useContext, useEffect, useState } from "react";
import aboutImage from "../assets/about.png";
import {
  FaLightbulb,
  FaRocket,
  FaHandshake,
  FaShieldAlt,
  FaUsers,
  FaGlobe,
  FaHeart,
  FaStar,
  FaAward,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { userDataContext } from "../context/UserContext";

function About() {
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();
  let { userData } = useContext(userDataContext);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const missionVisionValues = [
    {
      icon: FaLightbulb,
      title: "Our Vision",
      description:
        "To be the leading global platform for seamless and inspiring online shopping, empowering individuals to express their unique style with confidence and authenticity.",
      color: "from-cyan-400 to-blue-400",
      bgColor: "bg-cyan-500/10",
      borderColor: "border-cyan-400/30",
      iconColor: "text-cyan-300/90",
      delay: "delay-100",
    },
    {
      icon: FaRocket,
      title: "Our Mission",
      description:
        "To connect discerning buyers with high-quality, trendsetting products through an intuitive, secure, and delightful e-commerce experience that exceeds expectations.",
      color: "from-blue-400 to-purple-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-400/30",
      iconColor: "text-blue-400",
      delay: "delay-300",
    },
    {
      icon: FaHandshake,
      title: "Our Values",
      description:
        "Integrity, Innovation, Customer-Centricity, and Sustainability drive every decision we make, ensuring we build lasting relationships with our community.",
      color: "from-blue-400 to-pink-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-600/40",
      iconColor: "text-blue-600",
      delay: "delay-500",
    },
  ];

  const whyChooseUs = [
    {
      icon: FaShieldAlt,
      title: "Secure & Seamless Shopping",
      description:
        "Shop with complete peace of mind. Our platform ensures every transaction is secure, your data is protected, and your shopping experience is smooth.",
      stats: "99.9% Uptime",
    },
    {
      icon: FaUsers,
      title: "Thriving Community",
      description:
        "Join a vibrant community of fashion enthusiasts, style influencers, and trendsetters who share your passion for unique and quality products.",
      stats: "50K+ Members",
    },
    {
      icon: FaGlobe,
      title: "Global Trends, Personal Touch",
      description:
        "Access the latest global fashion trends with AI-powered personalized recommendations tailored specifically to your style preferences.",
      stats: "200+ Brands",
    },
    {
      icon: FaHeart,
      title: "Customer-First Approach",
      description:
        "Every feature, every policy, and every decision is made with our customers' satisfaction and happiness as the top priority.",
      stats: "4.9/5 Rating",
    },
    {
      icon: FaStar,
      title: "Premium Quality Assurance",
      description:
        "We carefully curate every product in our catalog, ensuring only the highest quality items reach our customers.",
      stats: "Quality Guaranteed",
    },
    {
      icon: FaAward,
      title: "Award-Winning Service",
      description:
        "Recognized for excellence in customer service, user experience, and innovation in the e-commerce industry.",
      stats: "Industry Leader",
    },
  ];

  const companyStats = [
    { number: "50K+", label: "Happy Customers" },
    { number: "200+", label: "Brand Partners" },
    { number: "99.9%", label: "Uptime" },
    { number: "4.9/5", label: "Customer Rating" },
  ];

  const handleCTA = () => {
    if (userData) {
      navigate("/collection");
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-l from-[#141414] to-[#0c2025] py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-400/3 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-blue-400/3 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-purple-400/3 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>

      <div className="relative lg:mt-10 md:mt-10 sm:mt-5 w-full max-w-7xl mx-auto">
        {/* Hero Section - About BuyBuddy */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-3 mb-6 mt-2">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              About <span className="text-white">BuyBuddy</span>
            </h1>
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-500"></div>
          </div>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mb-6"></div>
          <p className="text-lg sm:text-xl text-gray-300 font-medium max-w-3xl mx-auto leading-relaxed">
            BuyBuddy was born from a passion for smart, seamless shopping,
            dedicated to delivering quality products, exceptional service, and a
            truly satisfying experience.
          </p>
        </div>

        {/* Image and Detailed Description */}
        <div
          className={`flex flex-col lg:flex-row items-center justify-center gap-12 mb-20 transition-all duration-1000 ease-out delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="w-full sm:w-[80%] md:w-[85%] lg:w-[90%] xl:w-[95%] 2xl:w-full flex items-center justify-center">
            <div className="relative group w-full">
              <img
                src={aboutImage}
                alt="About BuyBuddy"
                className="w-full h-auto rounded-xl shadow-2xl border border-gray-700/50 object-cover transform group-hover:scale-104 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/20 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </div>

          <div className="lg:w-1/2 w-full flex flex-col items-start justify-center gap-6 text-center lg:text-left px-4 lg:px-0">
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              Your Journey to{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Effortless Style
              </span>{" "}
              Begins Here
            </h2>
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
              At BuyBuddy, we believe that modern shopping should be an
              experience of joy, not a chore. We combine cutting-edge technology
              with a curated selection of products to bring you a platform where
              quality meets convenience.
            </p>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed italic">
              "Fashion is not just about clothing; it's about expressing who you
              are and who you aspire to be. We're here to make that expression
              effortless and accessible."
            </p>

            {/* Company Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full mt-6">
              {companyStats.map((stat, index) => (
                <div
                  key={index}
                  className="text-center p-3 bg-gray-900/30 backdrop-blur-sm border border-gray-700/30 rounded-lg"
                >
                  <div className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    {stat.number}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-400 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mission, Vision, Values Section */}
        <div
          className={`mb-20 transition-all duration-1000 ease-out delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Our{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Foundation
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mb-4"></div>
            <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
              The principles that guide us in creating exceptional shopping
              experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {missionVisionValues.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={index}
                  className={`group relative bg-gray-900/50 backdrop-blur-md border ${
                    item.borderColor
                  } rounded-2xl p-8 shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 ${
                    item.delay
                  } ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`}
                  ></div>

                  <div
                    className={`relative w-20 h-20 ${item.bgColor} rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}
                  >
                    <IconComponent className={`w-10 h-10 ${item.iconColor}`} />
                  </div>

                  <div className="relative text-center space-y-4">
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-gray-300 text-sm sm:text-base leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                      {item.description}
                    </p>
                  </div>

                  <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-cyan-400/30 transition-all duration-300"></div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div
          className={`mb-16 transition-all duration-1000 ease-out delay-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                BuyBuddy
              </span>
              ?
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mb-4"></div>
            <p className="text-gray-400 text-base sm:text-lg max-w-3xl mx-auto">
              Discover what sets us apart and makes BuyBuddy the preferred
              choice for thousands of satisfied customers worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={index}
                  className="group bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 hover:bg-gray-800/50 hover:border-cyan-400/30 transition-all duration-300 transform hover:scale-105"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-white font-semibold text-base sm:text-lg group-hover:text-cyan-300 transition-colors duration-300">
                          {feature.title}
                        </h4>
                        <span className="text-xs text-cyan-400 font-medium bg-cyan-400/10 px-2 py-1 rounded-full text-center">
                          {feature.stats}
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm sm:text-base group-hover:text-gray-300 transition-colors duration-300 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to Action */}
        <div
          className={`text-center transition-all duration-1000 ease-out delay-800 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="bg-gradient-to-r from-cyan-900/30 to-blue-900/30 backdrop-blur-md border border-cyan-400/20 rounded-2xl p-8 sm:p-12 max-w-4xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Ready to Experience the{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                BuyBuddy
              </span>{" "}
              Difference?
            </h3>
            <p className="text-gray-300 text-base sm:text-lg mb-8 max-w-2xl mx-auto">
              Join our community of style enthusiasts and discover why BuyBuddy
              is more than just a shopping platform – it's your gateway to
              effortless style and exceptional quality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={handleCTA}
                className="cursor-pointer bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/30"
              >
                Explore Collections
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
