import React, { useState, useEffect } from 'react';
import { IoMdAddCircleOutline, IoMdMenu, IoMdClose } from "react-icons/io";
import { FaRegListAlt } from "react-icons/fa";
import { SiTicktick } from "react-icons/si";
import { useNavigate, useLocation } from 'react-router-dom';

function Sidebar() {
    let navigate = useNavigate();
    let location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const menuItems = [
        {
            icon: IoMdAddCircleOutline,
            text: "Add Items",
            path: "/add",
            iconSize: "w-6 h-6"
        },
        {
            icon: FaRegListAlt,
            text: "List Items",
            path: "/lists",
            iconSize: "w-5 h-5"
        },
        {
            icon: SiTicktick,
            text: "View Orders",
            path: "/orders",
            iconSize: "w-5 h-5"
        }
    ];

    const handleMenuClick = (path) => {
        navigate(path);
        setIsMobileMenuOpen(false); // Close menu on navigation
    };

    // Close mobile menu when route changes
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    return (
        <>
            {/* Mobile Menu Toggle Button */}
            <button
                className="fixed top-20 left-4 z-40 md:hidden bg-gray-800/90 p-2 rounded-lg text-white hover:bg-gray-700/90 transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle sidebar menu"
            >
                {isMobileMenuOpen ? (
                    <IoMdClose className="w-6 h-6" />
                ) : (
                    <IoMdMenu className="w-6 h-6" />
                )}
            </button>

            {/* Mobile Overlay */}
            {isMobileMenuOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 z-30 md:hidden"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}

            {/* Sidebar */}
            <div className={`
                fixed left-0 top-0 h-full z-40 transition-transform duration-300 ease-in-out
                w-64 md:w-72 lg:w-80 pt-16 md:pt-20
                bg-gradient-to-b from-[#141414] to-[#0c2025] 
                border-r border-gray-700/50 backdrop-blur-sm
                ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
            `}>
                
                {/* Sidebar Header */}
                <div className="h-16 md:h-20 flex items-center justify-center border-b border-gray-700/50 relative">
                    <h2 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                        Admin Panel
                    </h2>
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>
                </div>

                {/* Menu Items */}
                <div className="flex flex-col gap-2 p-4 md:p-6 mt-4">
                    {menuItems.map((item, index) => {
                        const IconComponent = item.icon;
                        const isActive = location.pathname === item.path;
                        return (
                            <div
                                key={index}
                                className={`flex items-center gap-4 px-4 py-3 rounded-lg cursor-pointer
                                    border border-gray-700/50 hover:border-gray-600/70
                                    ${isActive ? 'bg-cyan-700/50 border-cyan-500/70 text-white shadow-lg shadow-cyan-500/20' : 'bg-gray-800/30 hover:bg-gray-700/50'}
                                    text-gray-300 hover:text-white
                                    transition-all duration-200 ease-in-out
                                    transform hover:scale-[1.02] hover:shadow-lg hover:shadow-black/20`}
                                onClick={() => handleMenuClick(item.path)}
                            >
                                <IconComponent className={`${item.iconSize} flex-shrink-0 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                                <p className="text-sm md:text-base font-medium">
                                    {item.text}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* Decorative Elements */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-1 bg-gradient-to-r from-transparent via-gray-600/50 to-transparent rounded-full"></div>
                        <div className="w-2 h-2 bg-gray-600/50 rounded-full"></div>
                        <div className="w-8 h-1 bg-gradient-to-r from-transparent via-gray-600/50 to-transparent rounded-full"></div>
                    </div>
                </div>
            </div>

            {/* Content Spacer for Desktop - This ensures content is pushed to the right of the sidebar */}
            <div className="hidden md:block w-72 lg:w-80 flex-shrink-0"></div>
        </>
    );
}

export default Sidebar;

