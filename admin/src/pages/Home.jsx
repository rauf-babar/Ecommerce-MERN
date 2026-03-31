// import React from "react";
// import Nav from "../component/Nav";
// import Sidebar from "../component/Sidebar";

// function Home() {
//   return (
//     <div className="w-full min-h-screen bg-gradient-to-l from-[#141414] to-[#0c2025] text-white relative overflow-hidden">
//       {/* Background Decorative Elements */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gray-600/3 rounded-full blur-3xl animate-pulse"></div>
//         <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gray-500/3 rounded-full blur-2xl animate-pulse delay-2000"></div>
//         <div className="absolute top-3/4 left-3/4 w-64 h-64 bg-gray-400/3 rounded-full blur-xl animate-pulse delay-1000"></div>
//         <div className="absolute top-1/2 right-1/2 w-72 h-72 bg-gray-600/2 rounded-full blur-2xl animate-pulse delay-3000"></div>
//       </div>

//       {/* Navigation */}
//       <Nav />

//       {/* Sidebar */}
//       <Sidebar />

//       {/* Main Content Area */}
//       <div className="flex">
//         {/* Spacer for sidebar on desktop */}
//         <div className="hidden md:block w-72 lg:w-80 flex-shrink-0"></div>

//         {/* Main Content */}
//         <main className="flex-1 min-h-screen pt-16 md:pt-20 p-4 md:p-6 lg:p-8">
//           <div className="max-w-7xl mx-auto">
//             {/* Welcome Section */}
//             <div className="mb-8 md:mb-12">
//               <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
//                 Welcome to Admin Dashboard
//               </h1>
//               <p className="text-gray-400 text-lg md:text-xl">
//                 Manage your store efficiently with our comprehensive admin tools
//               </p>
//             </div>

//             {/* Quick Stats Cards */}
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
//               {/* Total Products Card */}
//               <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700/50 rounded-xl p-6 backdrop-blur-sm hover:shadow-lg hover:shadow-black/20 transition-all duration-300">
//                 <div className="flex items-center justify-between mb-4">
//                   <h3 className="text-gray-300 text-sm font-medium">
//                     Total Products
//                   </h3>
//                   <div className="w-8 h-8 bg-blue-600/20 rounded-lg flex items-center justify-center">
//                     <div className="w-4 h-4 bg-blue-500 rounded"></div>
//                   </div>
//                 </div>
//                 <p className="text-2xl md:text-3xl font-bold text-white">
//                   1,234
//                 </p>
//                 <p className="text-green-400 text-sm mt-2">
//                   +12% from last month
//                 </p>
//               </div>

//               {/* Total Orders Card */}
//               <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700/50 rounded-xl p-6 backdrop-blur-sm hover:shadow-lg hover:shadow-black/20 transition-all duration-300">
//                 <div className="flex items-center justify-between mb-4">
//                   <h3 className="text-gray-300 text-sm font-medium">
//                     Total Orders
//                   </h3>
//                   <div className="w-8 h-8 bg-green-600/20 rounded-lg flex items-center justify-center">
//                     <div className="w-4 h-4 bg-green-500 rounded"></div>
//                   </div>
//                 </div>
//                 <p className="text-2xl md:text-3xl font-bold text-white">856</p>
//                 <p className="text-green-400 text-sm mt-2">
//                   +8% from last month
//                 </p>
//               </div>

//               {/* Revenue Card */}
//               <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700/50 rounded-xl p-6 backdrop-blur-sm hover:shadow-lg hover:shadow-black/20 transition-all duration-300 md:col-span-2 lg:col-span-1">
//                 <div className="flex items-center justify-between mb-4">
//                   <h3 className="text-gray-300 text-sm font-medium">Revenue</h3>
//                   <div className="w-8 h-8 bg-purple-600/20 rounded-lg flex items-center justify-center">
//                     <div className="w-4 h-4 bg-purple-500 rounded"></div>
//                   </div>
//                 </div>
//                 <p className="text-2xl md:text-3xl font-bold text-white">
//                   $45,678
//                 </p>
//                 <p className="text-green-400 text-sm mt-2">
//                   +15% from last month
//                 </p>
//               </div>
//             </div>

//             {/* Quick Actions */}
//             <div className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 border border-gray-700/50 rounded-xl p-6 md:p-8 backdrop-blur-sm">
//               <h2 className="text-xl md:text-2xl font-bold mb-6 text-white">
//                 Quick Actions
//               </h2>
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//                 <button className="flex items-center gap-3 p-4 bg-gray-700/30 hover:bg-gray-600/40 rounded-lg transition-all duration-200 border border-gray-600/30 hover:border-gray-500/50">
//                   <div className="w-10 h-10 bg-blue-600/20 rounded-lg flex items-center justify-center">
//                     <div className="w-5 h-5 bg-blue-500 rounded"></div>
//                   </div>
//                   <span className="text-white font-medium">
//                     Add New Product
//                   </span>
//                 </button>

//                 <button className="flex items-center gap-3 p-4 bg-gray-700/30 hover:bg-gray-600/40 rounded-lg transition-all duration-200 border border-gray-600/30 hover:border-gray-500/50">
//                   <div className="w-10 h-10 bg-green-600/20 rounded-lg flex items-center justify-center">
//                     <div className="w-5 h-5 bg-green-500 rounded"></div>
//                   </div>
//                   <span className="text-white font-medium">View Orders</span>
//                 </button>

//                 <button className="flex items-center gap-3 p-4 bg-gray-700/30 hover:bg-gray-600/40 rounded-lg transition-all duration-200 border border-gray-600/30 hover:border-gray-500/50 sm:col-span-2 lg:col-span-1">
//                   <div className="w-10 h-10 bg-purple-600/20 rounded-lg flex items-center justify-center">
//                     <div className="w-5 h-5 bg-purple-500 rounded"></div>
//                   </div>
//                   <span className="text-white font-medium">Analytics</span>
//                 </button>
//               </div>
//             </div>
//           </div>
//         </main>
//       </div>

//       {/* Custom CSS for animations */}
//       <style jsx>{`
//         @keyframes float {
//           0%,
//           100% {
//             transform: translateY(0px);
//           }
//           50% {
//             transform: translateY(-10px);
//           }
//         }

//         .animate-float {
//           animation: float 6s ease-in-out infinite;
//         }
//       `}</style>
//     </div>
//   );
// }

// export default Home;



import React from 'react';
import Nav from '../component/Nav';
import Sidebar from '../component/Sidebar';

function Home() {
  return (
    <div className='w-full min-h-screen bg-gradient-to-l from-[#141414] to-[#0c2025] text-white relative overflow-hidden'>
      
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gray-600/3 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gray-500/3 rounded-full blur-2xl animate-pulse delay-2000"></div>
        <div className="absolute top-3/4 left-3/4 w-64 h-64 bg-gray-400/3 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/2 w-72 h-72 bg-gray-600/2 rounded-full blur-2xl animate-pulse delay-3000"></div>
      </div>

      {/* Navigation */}
      <Nav />
      
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content Area - This will be where other routes/components render */}
      <div className="flex">
        {/* Spacer for sidebar on desktop - This pushes content to the right of the sidebar */}
        <div className="hidden md:block w-72 lg:w-80 flex-shrink-0"></div>
        
        {/* Main content placeholder */}
        <main className="flex-1 min-h-screen pt-16 md:pt-20 p-4 md:p-6 lg:p-8">
          {/* Your main content for the Home page will go here. For now, it's empty as per your request. */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Admin Dashboard Overview
          </h1>
          <p className="text-gray-400 text-lg md:text-xl">
            Select an option from the sidebar to manage your store.
          </p>
        </main>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.03; }
          50% { transform: scale(1.05); opacity: 0.06; }
        }
        .animate-pulse { animation: pulse 8s ease-in-out infinite; }
      `}</style>
    </div>
  );
}

export default Home;