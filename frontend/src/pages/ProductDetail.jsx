import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom"; // Import useNavigate
import { userDataContext } from "../context/UserContext"; // Import authContext
import { shopDataContext } from "../context/ShopContext";
import { FaStar, FaShieldAlt, FaTruck, FaExchangeAlt, FaCheckCircle, FaTimesCircle, FaInfoCircle } from "react-icons/fa";
import RelatedProduct from "../component/RelatedProduct";

function ProductDetail() {
  let { productId } = useParams();
  let navigate = useNavigate(); 
  let { products, addToCart } = useContext(shopDataContext);
  let { userData } = useContext(userDataContext); 
  let [productData, setProductData] = useState(false);
  let [isVisible, setIsVisible] = useState(false);

  const [image, setImage] = useState("");
  const [image1, setImage1] = useState("");
  const [image2, setImage2] = useState("");
  const [image3, setImage3] = useState("");
  const [image4, setImage4] = useState("");
  const [selectedSizes, setSelectedSizes] = useState([]);

  // Notification state
  const [notification, setNotification] = useState({
    show: false,
    type: '', // 'success', 'error', 'info'
    message: ''
  });

  const sizeOrder = {
    'XS': 0, 'S': 1, 'M': 2, 'L': 3, 'XL': 4, 'XXL': 5,
    'XXXL': 6, '3XL': 6, 'XXXXL': 7, '4XL': 7
  }; // Define custom sort order for sizes

  const sortSizes = (sizes) => {
    return sizes.sort((a, b) => {
      const orderA = sizeOrder[a.toUpperCase()] !== undefined ? sizeOrder[a.toUpperCase()] : 99; // Assign high order for unknown sizes
      const orderB = sizeOrder[b.toUpperCase()] !== undefined ? sizeOrder[b.toUpperCase()] : 99;
      return orderA - orderB;
    });
  };

  // Show notification function
  const showNotification = (type, message) => {
    setNotification({ show: true, type, message });
    setTimeout(() => {
      setNotification({ show: false, type: '', message: '' });
    }, 3000);
  };

  const fetchProductsData = async () => {
    const foundProduct = products.find((item) => item._id === productId);
    if (foundProduct) {
      setProductData({ ...foundProduct, sizes: sortSizes(foundProduct.sizes) }); // Sort sizes here
      setImage1(foundProduct.image1);
      setImage2(foundProduct.image2);
      setImage3(foundProduct.image3);
      setImage4(foundProduct.image4);
      setImage(foundProduct.image1);
    }
  };

  useEffect(() => {
    fetchProductsData();
    const timer = setTimeout(() => setIsVisible(true), 200);
    return () => clearTimeout(timer);
  }, [productId, products]);

  // Deterministic rating based on product ID
  const getProductRating = (id) => {
    let hash = 0;
    for (let i = 0; i < id.length; i++) {
      hash = id.charCodeAt(i) + ((hash << 5) - hash);
    }
    const rating = (Math.abs(hash) % 16) / 10 + 3.5;
    return Math.round(rating * 10) / 10;
  };

  const generateStarRating = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(
          <FaStar key={i} className="w-4 h-4 text-yellow-400" />
        );
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(
          <div key={i} className="relative w-4 h-4">
            <FaStar className="w-4 h-4 text-gray-600 absolute" />
            <FaStar 
              className="w-4 h-4 text-yellow-400 absolute" 
              style={{ clipPath: 'inset(0 50% 0 0)' }}
            />
          </div>
        );
      } else {
        stars.push(
          <FaStar key={i} className="w-4 h-4 text-gray-600" />
        );
      }
    }
    return stars;
  };

  const handleSizeToggle = (size) => {
    setSelectedSizes(prev => {
      if (prev.includes(size)) {
        return prev.filter(s => s !== size);
      } else {
        return [...prev, size];
      }
    });
  };

  const handleAddToCart = async () => {
    if (!userData) { 
      showNotification('info', 'Please login to add items to your cart');
      setTimeout(() => {
        navigate("/login");
      }, 1500);
      return;
    }

    if (selectedSizes.length === 0) {
      showNotification('error', 'Please select at least one size');
      return;
    }
    
    try {
      const result = await addToCart(productData._id, selectedSizes);
      if (result.success) {
        setSelectedSizes([]);
        showNotification('success', result.message || 'Item(s) added to cart successfully!');
      } else {
        showNotification('error', result.message || 'Failed to add item(s) to cart');
      }
    } catch (error) {
      showNotification('error', 'An error occurred while adding to cart');
    }
  };

  const productImages = [image1, image2, image3, image4].filter(Boolean);

  const features = [
    { icon: FaShieldAlt, text: "100% Authentic", color: "text-green-400" },
    { icon: FaTruck, text: "Cash on Delivery", color: "text-blue-400" },
    { icon: FaExchangeAlt, text: "7 Days Exchange", color: "text-purple-400" },
  ];

  const productRating = productData ? getProductRating(productData._id) : 0;
  const reviewCount = productData ? Math.floor(productRating * 25) + 50 : 0;

  return productData ? (
    <div className="relative mt-10 w-full min-h-screen bg-gradient-to-l from-[#141414] to-[#0c2025] py-16 px-4 sm:px-6 lg:px-8">
      {/* Custom Notification */}
      {notification.show && (
        <div className={`fixed top-4 right-4 z-50 flex items-center gap-3 px-6 py-4 rounded-lg shadow-lg backdrop-blur-md border transition-all duration-300 transform ${
          notification.show ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
        } ${
          notification.type === 'success' 
            ? 'bg-green-900/80 border-green-500/50 text-green-100' 
            : notification.type === 'error'
            ? 'bg-red-900/80 border-red-500/50 text-red-100'
            : 'bg-blue-900/80 border-blue-500/50 text-blue-100'
        }`}>
          {notification.type === 'success' && <FaCheckCircle className="w-5 h-5 text-green-400" />}
          {notification.type === 'error' && <FaTimesCircle className="w-5 h-5 text-red-400" />}
          {notification.type === 'info' && <FaInfoCircle className="w-5 h-5 text-blue-400" />}
          <span className="font-medium">{notification.message}</span>
        </div>
      )}

      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-400/3 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-blue-400/3 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative w-full max-w-7xl mx-auto">
        {/* Main Product Section */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16 transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Image Gallery Section */}
          <div className="space-y-6">
            {/* Main Image */}
            <div className="relative group">
              <div className="aspect-square bg-gray-900/50 backdrop-blur-md border border-gray-700/50 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={image}
                  alt={productData.name}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-3">
              {productImages.map((img, index) => (
                <div
                  key={index}
                  onClick={() => setImage(img)}
                  className={`aspect-square bg-gray-900/50 backdrop-blur-md border rounded-lg overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 ${
                    image === img
                      ? "border-cyan-400 shadow-lg shadow-cyan-400/20"
                      : "border-gray-700/50 hover:border-gray-600"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${productData.name} ${index + 1}`}
                    className="w-full h-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Information Section */}
          <div className="space-y-6">
            {/* Product Name */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent leading-tight">
                {productData.name.toUpperCase()}
              </h1>

              {/* Rating and Reviews Count */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {generateStarRating(productRating)}
                </div>
                <span className="text-gray-400 text-sm">
                  ({reviewCount} ratings)
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="space-y-2">
              <div className="text-3xl sm:text-4xl font-bold text-white">
                RS {productData.price}
              </div>
              <div className="text-sm text-gray-400">
                Inclusive of all taxes • Free shipping on orders above RS 5000
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                {productData.description}
              </p>
            </div>

            {/* Size Selection */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">
                Select Size(s) {selectedSizes.length > 0 && (
                  <span className="text-cyan-400 text-sm font-normal">
                    ({selectedSizes.length} selected)
                  </span>
                )}
              </h3>
              <div className="flex flex-wrap gap-3">
                {productData.sizes.map((item, index) => {
                  const isSelected = selectedSizes.includes(item);

                  return (
                    <button
                      key={index}
                      onClick={() => handleSizeToggle(item)}
                      className={`px-4 py-2 border rounded-lg font-medium transition-all duration-300 ${
                        isSelected
                          ? "bg-cyan-600 border-cyan-500 text-white shadow-lg shadow-cyan-500/30"
                          : "bg-gray-800/50 border-gray-600 text-gray-300 hover:bg-gray-700/50 hover:border-gray-500"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
              {selectedSizes.length > 0 && (
                <div className="text-sm text-gray-400">
                  Selected: {selectedSizes.join(", ")}
                </div>
              )}
            </div>

            {/* Add to Cart Button */}
            <div className="space-y-4">
              <button 
                className={`w-full font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                  selectedSizes.length > 0
                    ? "bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white hover:shadow-cyan-500/30"
                    : "bg-gray-700 text-gray-400 cursor-not-allowed"
                }`}
                onClick={handleAddToCart}
                disabled={selectedSizes.length === 0}
              >
                Add to Cart {selectedSizes.length > 0 && `(${selectedSizes.length} size${selectedSizes.length > 1 ? 's' : ''})`}
              </button>
            </div>

            {/* Product Features */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">
                Why Choose This Product?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {features.map((feature, index) => {
                  const IconComponent = feature.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 bg-gray-800/30 backdrop-blur-sm border border-gray-700/30 rounded-lg"
                    >
                      <IconComponent className={`w-5 h-5 ${feature.color}`} />
                      <span className="text-gray-300 text-sm font-medium">
                        {feature.text}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs (Description Only) */}
        <div
          className={`mb-16 transition-all duration-1000 ease-out delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="bg-gray-900/50 backdrop-blur-md border border-gray-700/50 rounded-2xl p-6 sm:p-8">
            {/* Tab Content (Description only) */}
            <div className="space-y-4">
              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-white">
                  Product Description
                </h4>
                <p className="text-gray-300 leading-relaxed">
                  Enhance your wardrobe with this stylish and comfortable piece.
                  Crafted from premium materials, this product combines modern
                  design with exceptional quality. Perfect for both casual and
                  semi-formal occasions, it offers versatility and style that
                  complements any outfit.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                  <div className="space-y-2">
                    <h5 className="font-semibold text-white">
                      Material & Care
                    </h5>
                    <ul className="text-gray-400 text-sm space-y-1">
                      <li>• Premium quality fabric</li>
                      <li>• Machine washable</li>
                      <li>• Do not bleach</li>
                      <li>• Iron on low heat</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h5 className="font-semibold text-white">Features</h5>
                    <ul className="text-gray-400 text-sm space-y-1">
                      <li>• Comfortable fit</li>
                      <li>• Durable construction</li>
                      <li>• Versatile styling</li>
                      <li>• Color-fast fabric</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div
          className={`transition-all duration-1000 ease-out delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <RelatedProduct
            category={productData.category}
            subCategory={productData.subCategory}
            currentProductId={productData._id}
          />
        </div>
      </div>
    </div>
  ) : (
    <div className="w-full min-h-screen bg-gradient-to-l from-[#141414] to-[#0c2025] flex items-center justify-center">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-cyan-400"></div>
    </div>
  );
}

export default ProductDetail;

