import React, { useEffect, useState } from "react";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaBriefcase,
  FaUsers,
  FaRocket,
  FaClock,
  FaGlobe,
} from "react-icons/fa";

function Contact() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const contactInfo = [
    {
      icon: FaPhone,
      title: "Phone",
      value: "+1 (555) 123-4567",
      description: "24/7 Customer Support",
      color: "from-cyan-400 to-blue-400",
      bgColor: "bg-cyan-500/10",
      borderColor: "border-cyan-400/30",
      iconColor: "text-cyan-400/80",
      delay: "delay-100",
    },
    {
      icon: FaEnvelope,
      title: "Email",
      value: "hello@buybuddy.com",
      description: "General Inquiries",
      color: "from-blue-400 to-purple-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-400/30",
      iconColor: "text-blue-400",
      delay: "delay-300",
    },
    {
      icon: FaMapMarkerAlt,
      title: "Address",
      value: "123 Fashion Street",
      description: "Style City, SC 12345",
      color: "from-blue-400 to-pink-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-400/40",
      iconColor: "text-blue-400",
      delay: "delay-500",
    },
  ];

  const jobBenefits = [
    {
      icon: FaUsers,
      title: "Collaborative Team",
      description: "Work with talented professionals from around the world",
    },
    {
      icon: FaRocket,
      title: "Growth Opportunities",
      description:
        "Advance your career with continuous learning and development",
    },
    {
      icon: FaBriefcase,
      title: "Competitive Benefits",
      description: "Comprehensive package including health, dental, and vision",
    },
    {
      icon: FaClock,
      title: "Flexible Hours",
      description: "Work-life balance with flexible scheduling options",
    },
    {
      icon: FaGlobe,
      title: "Remote Friendly",
      description: "Hybrid and remote work opportunities available",
    },
  ];

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-l from-[#141414] to-[#0c2025] py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-400/3 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-blue-400/3 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-purple-400/3 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>

      <div className="relative w-full max-w-6xl mx-auto">
        {/* Hero Section */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex mt-8 items-center gap-3 mb-6">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Contact <span className="text-white">Us</span>
            </h1>
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-500"></div>
          </div>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mb-6"></div>
          <p className="text-lg sm:text-xl text-gray-300 font-medium max-w-3xl mx-auto leading-relaxed">
            We'd love to hear from you! Get in touch with our team for any
            questions, support, or collaboration opportunities.
          </p>
        </div>

        {/* Contact Information Cards */}
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16 transition-all duration-1000 ease-out delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {contactInfo.map((contact, index) => {
            const IconComponent = contact.icon;
            return (
              <div
                key={index}
                className={`group relative bg-gray-900/50 backdrop-blur-md border ${
                  contact.borderColor
                } rounded-2xl p-6 sm:p-8 shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 ${
                  contact.delay
                } ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${contact.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`}
                ></div>

                <div className="relative text-center space-y-4">
                  <div
                    className={`w-16 h-16 ${contact.bgColor} rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300`}
                  >
                    <IconComponent className={`w-8 h-8 ${contact.iconColor}`} />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors duration-300">
                    {contact.title}
                  </h3>

                  <p className="text-gray-200 text-base sm:text-lg font-medium group-hover:text-white transition-colors duration-300 break-words">
                    {contact.value}
                  </p>

                  <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">
                    {contact.description}
                  </p>
                </div>

                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-cyan-400/30 transition-all duration-300"></div>
              </div>
            );
          })}
        </div>

        {/* Jobs at BuyBuddy Section */}
        <div
          className={`transition-all duration-1000 ease-out delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="bg-gradient-to-r from-cyan-900/30 to-blue-900/30 backdrop-blur-md border border-cyan-400/20 rounded-2xl p-6 sm:p-8 lg:p-12 max-w-5xl mx-auto">
            <div className="text-center space-y-6">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-xl flex items-center justify-center">
                  <FaBriefcase className="w-6 h-6 text-cyan-400" />
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white text-center sm:text-left">
                  Jobs at{" "}
                  <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    BuyBuddy
                  </span>
                </h2>
              </div>

              <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
                Ready to join our dynamic team? We're always looking for
                passionate individuals who share our vision of revolutionizing
                the e-commerce experience and creating exceptional customer
                journeys.
              </p>

              {/* Job Benefits Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 my-8">
                {jobBenefits.slice(0, 3).map((benefit, index) => {
                  const IconComponent = benefit.icon;
                  return (
                    <div
                      key={index}
                      className="flex flex-col items-center gap-3 p-4 sm:p-6 bg-gray-800/30 backdrop-blur-sm border border-gray-700/30 rounded-lg hover:bg-gray-800/50 hover:border-cyan-400/30 transition-all duration-300 group"
                    >
                      <IconComponent className="w-6 h-6 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
                      <span className="text-white font-semibold text-sm sm:text-base text-center">
                        {benefit.title}
                      </span>
                      <span className="text-gray-400 text-xs sm:text-sm text-center leading-relaxed">
                        {benefit.description}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Additional Benefits for larger screens */}
              <div className="hidden lg:grid grid-cols-2 gap-4 mb-8">
                {jobBenefits.slice(3).map((benefit, index) => {
                  const IconComponent = benefit.icon;
                  return (
                    <div
                      key={index + 3}
                      className="flex flex-col items-center gap-3 p-4 bg-gray-800/30 backdrop-blur-sm border border-gray-700/30 rounded-lg hover:bg-gray-800/50 hover:border-cyan-400/30 transition-all duration-300 group"
                    >
                      <IconComponent className="w-6 h-6 text-purple-400 group-hover:scale-110 transition-transform duration-300" />
                      <span className="text-white font-semibold text-sm text-center">
                        {benefit.title}
                      </span>
                      <span className="text-gray-400 text-xs text-center leading-relaxed">
                        {benefit.description}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Application Section */}
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 sm:p-8 space-y-6">
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  How to Apply
                </h3>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  Interested in joining our team? We'd love to hear from you!
                  Send your resume, cover letter, and portfolio (if applicable)
                  to our HR team:
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 p-4 sm:p-6 bg-gradient-to-r from-cyan-900/40 to-blue-900/40 rounded-lg border border-cyan-400/30 hover:border-cyan-400/50 transition-all duration-300 group">
                  <FaEnvelope className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
                  <a
                    href="mailto:admin@buybuddy.com?subject=Job Application - [Position Name]"
                    className="text-cyan-400 hover:text-cyan-300 font-semibold text-lg sm:text-xl transition-colors duration-300 break-all sm:break-normal"
                  >
                    admin@buybuddy.com
                  </a>
                </div>

                <div className="space-y-3 text-gray-400 text-xs sm:text-sm">
                  <p className="flex items-start gap-2">
                    <span className="text-cyan-400 font-bold">•</span>
                    <span>
                      Please include the position you're applying for in the
                      subject line
                    </span>
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-cyan-400 font-bold">•</span>
                    <span>
                      We review all applications and respond to qualified
                      candidates within 5-7 business days
                    </span>
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-cyan-400 font-bold">•</span>
                    <span>
                      Current openings include: Frontend Developer, Backend
                      Developer, UI/UX Designer, and Marketing Specialist
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
