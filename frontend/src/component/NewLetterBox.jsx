import React, { useState } from 'react';
import { FaEnvelope, FaCheckCircle, FaGift } from 'react-icons/fa';

function NewsletterBox() {
    const [email, setEmail] = useState('');
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email.trim()) {
            setIsSubscribed(true);
            setShowSuccess(true);
            setEmail('');
            
            // Hide success message after 3 seconds
            setTimeout(() => {
                setShowSuccess(false);
                setIsSubscribed(false);
            }, 3000);
        }
    };

    return (
        <div className='relative w-full min-h-[50vh] flex justify-center items-center bg-gradient-to-l from-[#141414] to-[#0c2025] py-16 px-4 sm:px-6 lg:px-8 overflow-hidden'>
            {/* Background decorative elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-400/5 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-blue-400/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 right-1/3 w-32 h-32 bg-purple-400/5 rounded-full blur-2xl animate-pulse delay-500"></div>
            </div>

            {/* Main content container */}
            <div className='relative w-full max-w-4xl mx-auto text-center'>
                {/* Success notification */}
                {showSuccess && (
                    <div className="fixed top-24 right-4 z-50 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-4 rounded-lg shadow-xl border border-green-500/30 backdrop-blur-md animate-slide-in-right">
                        <div className="flex items-center gap-3">
                            <FaCheckCircle className="w-5 h-5" />
                            <span className="font-semibold">Successfully subscribed! Welcome to BuyBuddy!</span>
                        </div>
                    </div>
                )}

                {/* Header section */}
                <div className='mb-12 space-y-6'>
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="p-3 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full border border-cyan-400/30">
                            <FaGift className="w-8 h-8 text-cyan-400" />
                        </div>
                        <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent'>
                            Unlock Exclusive Savings
                        </h2>
                    </div>
                    
                    <div className="w-32 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mb-6"></div>
                    
                    <p className='text-lg sm:text-xl text-gray-300 font-medium max-w-2xl mx-auto leading-relaxed'>
                        Join our VIP community and get <span className="text-cyan-400 font-bold">20% off</span> your first order, plus early access to new arrivals and exclusive deals!
                    </p>
                    
                    <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
                        <span className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                            Exclusive Discounts
                        </span>
                        <span className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                            Early Access
                        </span>
                        <span className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                            Style Tips
                        </span>
                    </div>
                </div>

                {/* Subscription form */}
                <form onSubmit={handleSubmit} className='w-full max-w-2xl mx-auto'>
                    <div className='flex flex-col sm:flex-row gap-4 p-2 bg-gray-900/50 backdrop-blur-md rounded-2xl border border-gray-700/50 shadow-2xl'>
                        <div className="relative flex-1">
                            <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input 
                                type="email" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder='Enter your email address' 
                                className='w-full h-14 pl-12 pr-4 bg-gray-800/70 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400/50 transition-all duration-300 text-lg'
                                required
                            />
                        </div>
                        
                        <button 
                            type='submit'
                            disabled={isSubscribed}
                            className='h-14 px-8 sm:px-12 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 disabled:from-green-600 disabled:to-emerald-600 text-white font-bold rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/30 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-w-[140px]'
                        >
                            {isSubscribed ? (
                                <>
                                    <FaCheckCircle className="w-5 h-5" />
                                    <span>Subscribed!</span>
                                </>
                            ) : (
                                <>
                                    <FaEnvelope className="w-5 h-5" />
                                    <span>Subscribe</span>
                                </>
                            )}
                        </button>
                    </div>
                    
                    <p className="text-xs text-gray-500 mt-4 max-w-md mx-auto">
                        By subscribing, you agree to receive promotional emails. You can unsubscribe at any time. 
                        <span className="text-cyan-400 hover:text-cyan-300 cursor-pointer"> Privacy Policy</span>
                    </p>
                </form>

                {/* Trust indicators */}
                <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-gray-400 text-sm">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                        <span>10,000+ Happy Subscribers</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse delay-300"></div>
                        <span>No Spam, Ever</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse delay-700"></div>
                        <span>Unsubscribe Anytime</span>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes slide-in-right {
                    from {
                        opacity: 0;
                        transform: translateX(100%);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }
                .animate-slide-in-right {
                    animation: slide-in-right 0.5s ease-out forwards;
                }
            `}</style>
        </div>
    );
}

export default NewsletterBox;

