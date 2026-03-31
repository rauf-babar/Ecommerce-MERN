import React from "react";
import Logo from "../assets/logo.png";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaHeart,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Footer() {
  const navigate = useNavigate();

  const companyLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Collections", path: "/collection" },
    { name: "Contact", path: "/contact" },
  ];

  const supportLinks = [
    { name: "Privacy Policy", path: "/privacy" },
    { name: "Terms of Service", path: "/terms" },
    { name: "Shipping Info", path: "/shipping" },
    { name: "Returns & Exchanges", path: "/returns" },
  ];

  const socialLinks = [
    { icon: FaFacebookF, color: "hover:text-blue-400" },
    { icon: FaTwitter, color: "hover:text-sky-400" },
    { icon: FaInstagram, color: "hover:text-pink-400" },
    { icon: FaLinkedinIn, color: "hover:text-blue-500" },
  ];

  const contactInfo = [
    { icon: FaPhone, text: "+1 (555) 123-4567", type: "phone" },
    { icon: FaEnvelope, text: "admin@buybuddy.com", type: "email" },
    {
      icon: FaMapMarkerAlt,
      text: "123 Fashion Street, Style City, SC 12345",
      type: "address",
    },
  ];

  return (
    <footer className="relative w-full bg-gradient-to-l from-[#141414] to-[#0c2025] text-white overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-400/3 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-blue-400/3 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Main footer content */}
      <div className="relative w-full px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Company Info Section */}
            <div className="lg:col-span-1 space-y-6">
              <div className="flex items-center gap-3">
                <img
                  src={Logo}
                  alt="BuyBuddy Logo"
                  className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
                />
                <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  BuyBuddy
                </h2>
              </div>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-sm">
                Your trusted fashion destination offering premium quality
                clothing with unmatched style and comfort. Discover the perfect
                blend of trendsetting designs and timeless elegance.
              </p>

              <div className="flex items-center gap-2 text-sm text-cyan-400 font-medium">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Fast, Secure & Reliable</span>
              </div>

              {/* Social Media Links */}
              <div className="flex items-center gap-4">
                <span className="text-gray-400 text-sm font-medium">
                  Follow Us:
                </span>
                <div className="flex gap-3">
                  {socialLinks.map((social, index) => {
                    const IconComponent = social.icon;
                    return (
                      <a
                        key={index}
                        href="#"
                        onClick={(e) => e.preventDefault()}
                        className={`w-10 h-10 bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-lg flex items-center justify-center text-gray-400 ${social.color} transition-all duration-300 hover:scale-110 hover:bg-gray-700/50`}
                        aria-label={`Follow us on ${social.icon.name}`}
                      >
                        <IconComponent className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Company Links */}
            <div className="space-y-6">
              <h3 className="text-lg sm:text-xl font-bold text-white relative">
                Company
                <div className="absolute bottom-0 left-0 w-8 h-0.5 bg-gradient-to-r from-cyan-400 to-transparent"></div>
              </h3>
              <ul className="space-y-3">
                {companyLinks.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => navigate(link.path)}
                      className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 text-sm sm:text-base hover:translate-x-1 transform transition-transform cursor-pointer"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support Links */}
            <div className="space-y-6">
              <h3 className="text-lg sm:text-xl font-bold text-white relative">
                Support
                <div className="absolute bottom-0 left-0 w-8 h-0.5 bg-gradient-to-r from-blue-400 to-transparent"></div>
              </h3>
              <ul className="space-y-3">
                {supportLinks.map((link, index) => (
                  <li key={index}>
                    <span className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 text-sm sm:text-base hover:translate-x-1 transform transition-transform cursor-default">
                      {link.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <h3 className="text-lg sm:text-xl font-bold text-white relative">
                Get In Touch
                <div className="absolute bottom-0 left-0 w-8 h-0.5 bg-gradient-to-r from-purple-400 to-transparent"></div>
              </h3>
              <div className="space-y-4">
                {contactInfo.map((contact, index) => {
                  const IconComponent = contact.icon;
                  return (
                    <div key={index} className="flex items-start gap-3 group">
                      <div className="w-8 h-8 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg flex items-center justify-center mt-0.5 group-hover:scale-110 transition-transform duration-300">
                        <IconComponent className="w-4 h-4 text-cyan-400" />
                      </div>
                      <div>
                        <p className="text-gray-300 text-sm sm:text-base group-hover:text-white transition-colors duration-300">
                          {contact.text}
                        </p>
                        {contact.type === "email" && (
                          <p className="text-xs text-gray-500 mt-1">
                            Customer Support
                          </p>
                        )}
                        {contact.type === "phone" && (
                          <p className="text-xs text-gray-500 mt-1">
                            24/7 Available
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Newsletter Signup Teaser */}
              <div className="bg-gradient-to-r from-cyan-900/30 to-blue-900/30 backdrop-blur-sm border border-cyan-400/20 rounded-lg p-4">
                <h4 className="text-white font-semibold text-sm mb-2">
                  Stay Updated
                </h4>
                <p className="text-gray-300 text-xs mb-3">
                  Get exclusive deals and style tips!
                </p>
                <button
                  onClick={() => {
                    // Scroll to newsletter section
                    const newsletterSection =
                      document.querySelector("[data-newsletter]");
                    if (newsletterSection) {
                      newsletterSection.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="text-cyan-400 hover:text-cyan-300 text-xs font-medium transition-colors duration-300"
                >
                  Subscribe Now →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-gray-800/50 bg-gray-900/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span>© 2025 BuyBuddy.com - All rights reserved</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span>Made with</span>
              <FaHeart className="w-3 h-3 text-red-500 animate-pulse" />
              <span>for fashion lovers</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
