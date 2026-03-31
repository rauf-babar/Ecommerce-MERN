import React, { useContext, useEffect, useState } from "react";
import { shopDataContext } from "../context/ShopContext";
import Card from "../component/Card";
import { FaFilter, FaTimes, FaSearch } from "react-icons/fa";

function Collections() {
  const { products, globalSearchTerm, isGlobalSearchActive, clearGlobalSearch } = useContext(shopDataContext);

  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState("relevant");
  const [isFilterMenuOpen, setIsFilterMenuOpen] = useState(false);
  const [localSearchTerm, setLocalSearchTerm] = useState(""); // Local search term for filter sidebar
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const toggleCategory = (e) => {
    const value = e.target.value;
    setCategory((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
    // Clear global search when local filters are used
    if (isGlobalSearchActive) {
      clearGlobalSearch();
    }
  };

  const toggleSubCategory = (e) => {
    const value = e.target.value;
    setSubCategory((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
    // Clear global search when local filters are used
    if (isGlobalSearchActive) {
      clearGlobalSearch();
    }
  };

  const handleLocalSearchChange = (e) => {
    const value = e.target.value;
    setLocalSearchTerm(value);
    // Clear global search when local search is used
    if (isGlobalSearchActive) {
      clearGlobalSearch();
    }
  };

  const applyFilter = () => {
    let productCopy = [...products];
    
    // Priority 1: Global search from nav (overrides everything)
    if (isGlobalSearchActive && globalSearchTerm) {
      productCopy = productCopy.filter((item) =>
        item.name.toLowerCase().includes(globalSearchTerm.toLowerCase())
      );
    } else {
      // Priority 2: Local filters and search
      
      // Apply local search filter
      if (localSearchTerm) {
        productCopy = productCopy.filter((item) =>
          item.name.toLowerCase().includes(localSearchTerm.toLowerCase())
        );
      }
      
      // Apply category filter
      if (category.length > 0) {
        productCopy = productCopy.filter((item) =>
          category.includes(item.category)
        );
      }
      
      // Apply sub-category filter
      if (subCategory.length > 0) {
        productCopy = productCopy.filter((item) =>
          subCategory.includes(item.subCategory)
        );
      }
    }
    
    setFilterProducts(productCopy);
  };

  useEffect(() => {
    let sorted = [...filterProducts];
    switch (sortType) {
      case "low-high":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "high-low":
        sorted.sort((a, b) => b.price - a.price);
        break;
      default:
        sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
    }
    setFilterProducts(sorted);
  }, [sortType]);

  useEffect(() => {
    applyFilter();
  }, [products, category, subCategory, localSearchTerm, globalSearchTerm, isGlobalSearchActive]);

  const clearAllFilters = () => {
    setCategory([]);
    setSubCategory([]);
    setLocalSearchTerm("");
    setSortType("relevant");
    clearGlobalSearch(); // Also clear global search
  };

  const toggleFilterMenu = () => {
    setIsFilterMenuOpen(!isFilterMenuOpen);
  };

  // Get current search term for display
  const getCurrentSearchTerm = () => {
    if (isGlobalSearchActive && globalSearchTerm) {
      return globalSearchTerm;
    }
    return localSearchTerm;
  };

  // Check if any filters are active
  const hasActiveFilters = () => {
    return (isGlobalSearchActive && globalSearchTerm) || 
           localSearchTerm || 
           category.length > 0 || 
           subCategory.length > 0;
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-l from-[#141414] to-[#0c2025] flex flex-col lg:flex-row justify-start pt-[70px] overflow-x-hidden relative">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-400/3 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-blue-400/3 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Filter/Close Button for Small Screens */}
      <button
        className="lg:hidden fixed top-[80px] right-4 z-50 p-3 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/30"
        onClick={toggleFilterMenu}
      >
        {isFilterMenuOpen ? (
          <FaTimes className="w-5 h-5" />
        ) : (
          <FaFilter className="w-5 h-5" />
        )}
      </button>

      {/* Overlay for mobile filter menu */}
      {isFilterMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-30"
          onClick={() => setIsFilterMenuOpen(false)}
        />
      )}

      {/* Filter Sidebar (Desktop) / Modal (Mobile) */}
      <div
        className={`fixed lg:static top-0 left-0 w-full sm:w-80 lg:w-[280px] xl:w-[320px] h-full lg:h-auto bg-gradient-to-br from-[#0c2025]/95 to-[#141414]/95 backdrop-blur-xl border-r border-gray-700/50 text-gray-200 p-6 lg:p-8 z-40 transform transition-all duration-300 shadow-2xl
        ${isFilterMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="flex justify-between items-center mb-8 lg:mb-6">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            FILTERS
          </h2>
          <button
            className="lg:hidden text-gray-400 hover:text-white transition-colors duration-300 p-2 rounded-full hover:bg-gray-700/50"
            onClick={() => setIsFilterMenuOpen(false)}
          >
            <FaTimes className="w-6 h-6" />
          </button>
        </div>

        {/* Global Search Indicator */}
        {isGlobalSearchActive && globalSearchTerm && (
          <div className="mb-6 p-4 rounded-lg bg-cyan-900/30 border border-cyan-700/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-cyan-300 font-medium">Global Search Active</p>
                </div>
              <button
                onClick={clearGlobalSearch}
                className="text-cyan-400 hover:text-white transition-colors duration-200 cursor-pointer"
              >
                <FaTimes className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Local Search Bar - Only show if global search is not active */}
        {!isGlobalSearchActive && (
          <div className="mb-8 relative">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search products..."
                value={localSearchTerm}
                onChange={handleLocalSearchChange}
                className="w-full pl-10 pr-4 py-3 bg-gray-800/70 border border-gray-700/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>
        )}

        {/* Categories - Disabled if global search is active */}
        <div className={`mb-8 p-5 rounded-xl bg-gray-800/50 border border-gray-700/50 shadow-inner shadow-black/20 backdrop-blur-sm ${isGlobalSearchActive ? 'opacity-50' : ''}`}>
          <p className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
            CATEGORIES
          </p>
          {["Men", "Women", "Kids"].map((cat) => (
            <label key={cat} className="flex items-center gap-3 text-base font-light mb-3 cursor-pointer hover:text-cyan-300 transition-colors duration-200 group">
              <div className="relative">
                <input
                  type="checkbox"
                  value={cat}
                  onChange={toggleCategory}
                  checked={category.includes(cat)}
                  disabled={isGlobalSearchActive}
                  className="w-5 h-5 appearance-none border-2 border-gray-500 rounded-md bg-gray-700 checked:bg-gradient-to-r checked:from-cyan-500 checked:to-blue-500 checked:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                />
                {category.includes(cat) && !isGlobalSearchActive && (
                  <svg className="absolute top-0.5 left-0.5 w-4 h-4 text-white pointer-events-none" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <span className={`group-hover:translate-x-1 transition-transform duration-200 ${isGlobalSearchActive ? 'cursor-not-allowed' : ''}`}>{cat.toUpperCase()}</span>
            </label>
          ))}
        </div>

        {/* Sub-Categories - Disabled if global search is active */}
        <div className={`mb-8 p-5 rounded-xl bg-gray-800/50 border border-gray-700/50 shadow-inner shadow-black/20 backdrop-blur-sm ${isGlobalSearchActive ? 'opacity-50' : ''}`}>
          <p className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
            SUB-CATEGORIES
          </p>
          {["Top Wear", "Bottom Wear", "Winter Wear"].map((sub) => (
            <label key={sub} className="flex items-center gap-3 text-base font-light mb-3 cursor-pointer hover:text-cyan-300 transition-colors duration-200 group">
              <div className="relative">
                <input
                  type="checkbox"
                  value={sub}
                  onChange={toggleSubCategory}
                  checked={subCategory.includes(sub)}
                  disabled={isGlobalSearchActive}
                  className="w-5 h-5 appearance-none border-2 border-gray-500 rounded-md bg-gray-700 checked:bg-gradient-to-r checked:from-cyan-500 checked:to-blue-500 checked:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                />
                {subCategory.includes(sub) && !isGlobalSearchActive && (
                  <svg className="absolute top-0.5 left-0.5 w-4 h-4 text-white pointer-events-none" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <span className={`group-hover:translate-x-1 transition-transform duration-200 ${isGlobalSearchActive ? 'cursor-not-allowed' : ''}`}>{sub.toUpperCase()}</span>
            </label>
          ))}
        </div>

        {/* Clear Filters Button */}
        <button
          onClick={clearAllFilters}
          disabled={!hasActiveFilters()}
          className="w-full py-3 px-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold rounded-lg transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          Clear All Filters
        </button>

        {/* Close button at the bottom for mobile */}
        <button
          onClick={() => setIsFilterMenuOpen(false)}
          className="lg:hidden w-full mt-4 py-3 px-4 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white font-semibold rounded-lg transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-[1.02] flex items-center justify-center gap-2"
        >
          <FaTimes className="w-4 h-4" />
          Close Filters
        </button>
      </div>

      {/* Product Display Area */}
      <div className={`flex-1 p-4 sm:p-6 lg:p-8 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        {/* Heading and Sort */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 lg:mb-12">
          <div className="text-center sm:text-left mb-6 sm:mb-0">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              ALL COLLECTIONS
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto sm:mx-0 mb-2"></div>
            <p className="text-gray-300 text-sm sm:text-base">
              {getCurrentSearchTerm() ? `Search results for "${getCurrentSearchTerm()}"` : "Discover our complete range of products"}
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <span className="text-gray-400 text-sm">
              {filterProducts.length} product{filterProducts.length !== 1 ? 's' : ''} found
            </span>
            <select
              value={sortType}
              onChange={(e) => setSortType(e.target.value)}
              className="bg-gray-800/70 border border-gray-700/50 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200 shadow-md hover:shadow-lg min-w-[200px]"
            >
              <option value="relevant">Sort by Relevance</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Cards Grid */}
        {filterProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 justify-items-center">
            {filterProducts.map((item, index) => (
              <div 
                key={item._id || index} 
                className="animate-fade-in" 
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Card
                  id={item._id}
                  name={item.name}
                  price={item.price}
                  image={item.image1}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400 text-center">
            <div className="w-16 h-16 bg-gray-700/50 rounded-full flex items-center justify-center mb-4">
              <FaSearch className="w-8 h-8 text-gray-500" />
            </div>
            <p className="text-xl font-semibold mb-2">No products found</p>
            <p className="text-gray-500 mb-4">
              {getCurrentSearchTerm() 
                ? `No products match "${getCurrentSearchTerm()}"` 
                : "Try adjusting your filters or search terms"
              }
            </p>
            <button
              onClick={clearAllFilters}
              className="px-6 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-semibold rounded-lg transition-all duration-300"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Collections;

