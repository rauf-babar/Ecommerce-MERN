import React, { useContext, useState } from "react";
import Nav from "../component/Nav";
import Sidebar from "../component/Sidebar";
import upload from "../assets/upload.png";
import { authDataContext } from "../context/AuthContext";
import axios from "axios";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

function Add() {
  const [image1, setImage1] = useState(false);
  const [image2, setImage2] = useState(false);
  const [image3, setImage3] = useState(false);
  const [image4, setImage4] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Men");
  const [price, setPrice] = useState("");
  const [subCategory, setSubCategory] = useState("Top Wear");
  const [sizes, setSizes] = useState([]);
  const [bestseller, setBestSeller] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Error + notification
  const [imageUploadError, setImageUploadError] = useState("");
  const [sizeError, setSizeError] = useState("");
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");
  const [notificationType, setNotificationType] = useState("success");

  const { serverUrl } = useContext(authDataContext);

  const toggleSize = (size) => {
    setSizes((prev) =>
      prev.includes(size)
        ? prev.filter((item) => item !== size)
        : [...prev, size]
    );
    setSizeError(""); // Clear error when size selected
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setImageUploadError("");
    setSizeError("");

    // VALIDATION
    if (!image1 || !image2 || !image3 || !image4) {
      setImageUploadError("All 4 images are required.");
      return;
    }
    if (sizes.length === 0) {
      setSizeError("At least one size must be selected.");
      return;
    }

    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("subCategory", subCategory);
      formData.append("bestseller", bestseller);
      formData.append("sizes", JSON.stringify(sizes));
      formData.append("image1", image1);
      formData.append("image2", image2);
      formData.append("image3", image3);
      formData.append("image4", image4);

      const result = await axios.post(
        serverUrl + "/api/product/addproduct",
        formData
      );

      if (result.data) {
        setNotificationMessage("Product Added Successfully!");
        setNotificationType("success");
        setShowNotification(true);

        // Reset all fields
        setName("");
        setDescription("");
        setPrice("");
        setCategory("Men");
        setSubCategory("Top Wear");
        setSizes([]);
        setBestSeller(false);
        setImage1(false);
        setImage2(false);
        setImage3(false);
        setImage4(false);
      }
    } catch (error) {
      setNotificationMessage("Product Failed to Add. Please try again.");
      setNotificationType("error");
      setShowNotification(true);
      console.log(error);
    } finally {
      setIsLoading(false);
      setTimeout(() => setShowNotification(false), 3000);
    }
  };

  const getImageBorderClass = (img) => {
    if (img) return "border-cyan-500/70"; // Success border
    if (imageUploadError) return "border-red-500"; // Error border
    return "border-gray-700/50"; // Default
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-l from-[#141414] to-[#0c2025] text-white relative overflow-hidden">
      <Nav />
      <Sidebar />

      {/* Notification */}
      {showNotification && (
        <div
          className={`fixed top-24 right-4 z-50 p-4 rounded-lg shadow-lg flex items-center gap-3 transition-all duration-300
            ${
              notificationType === "success"
                ? "bg-green-600/90"
                : "bg-red-600/90"
            }`}
        >
          {notificationType === "success" ? (
            <FaCheckCircle className="w-6 h-6 text-white" />
          ) : (
            <FaTimesCircle className="w-6 h-6 text-white" />
          )}
          <span className="text-white font-medium">{notificationMessage}</span>
        </div>
      )}

      {/* Main Content */}
      <div className="flex">
        <div className="hidden md:block w-72 lg:w-80 flex-shrink-0"></div>

        <main className="flex-1 min-h-screen pt-16 md:pt-20 p-4 md:p-6 lg:p-8">
          <form
            onSubmit={handleAddProduct}
            className="w-full max-w-4xl mx-auto bg-gray-900/70 border border-gray-700/50 backdrop-blur-md rounded-xl shadow-lg p-6 sm:p-8 md:p-10 flex flex-col gap-6"
          >
            <h1 className="text-4xl font-bold text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text mt-10">
              Add New Product
            </h1>

            {/* Upload Images */}
            <div className="flex flex-col gap-3">
              <p className="text-xl font-semibold text-gray-300">
                Upload Images
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[image1, image2, image3, image4].map((img, index) => (
                  <label
                    key={index}
                    className="w-full aspect-square cursor-pointer relative group"
                  >
                    <img
                      src={!img ? upload : URL.createObjectURL(img)}
                      alt={`Product Image ${index + 1}`}
                      className={`w-full h-full object-cover rounded-lg border-3 ${getImageBorderClass(
                        img
                      )} group-hover:border-cyan-500/70 transition-all duration-200`}
                    />
                    <input
                      type="file"
                      hidden
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (index === 0) setImage1(file);
                        else if (index === 1) setImage2(file);
                        else if (index === 2) setImage3(file);
                        else if (index === 3) setImage4(file);
                        setImageUploadError("");
                      }}
                    />
                    <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <span className="text-white text-sm font-medium">
                        {img ? "Change" : ""}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
              {imageUploadError && (
                <p className="text-red-400 text-sm mt-2">{imageUploadError}</p>
              )}
            </div>

            {/* Product Name */}
            <div className="flex flex-col gap-3">
              <label className="text-lg font-semibold text-gray-300">
                Product Name
              </label>
              <input
                required
                type="text"
                placeholder="e.g., Stylish Men's T-Shirt"
                className="w-full h-12 px-4 bg-gray-800/60 border border-gray-700/50 rounded-lg text-white"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* Description */}
            <div className="flex flex-col gap-3">
              <label className="text-lg font-semibold text-gray-300">
                Product Description
              </label>
              <textarea
                required
                placeholder="Provide a detailed description of the product..."
                className="w-full h-32 px-4 py-3 bg-gray-800/60 border border-gray-700/50 rounded-lg text-white resize-y"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            {/* Category & SubCategory */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-3">
                <label className="text-lg font-semibold text-gray-300">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full h-12 px-4 bg-gray-800/60 border border-gray-700/50 rounded-lg text-white"
                >
                  <option value="Men">Men</option>
                  <option value="Women">Women</option>
                  <option value="Kids">Kids</option>
                </select>
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-lg font-semibold text-gray-300">
                  Sub-Category
                </label>
                <select
                  value={subCategory}
                  onChange={(e) => setSubCategory(e.target.value)}
                  className="w-full h-12 px-4 bg-gray-800/60 border border-gray-700/50 rounded-lg text-white"
                >
                  <option value="Top Wear">Top Wear</option>
                  <option value="Bottom Wear">Bottom Wear</option>
                  <option value="Winter Wear">Winter Wear</option>
                </select>
              </div>
            </div>

            {/* Price */}
            <div className="flex flex-col gap-3">
              <label className="text-lg font-semibold text-gray-300">
                Price
              </label>
              <input
                required
                type="number"
                placeholder="e.g., 1200"
                className="w-full h-12 px-4 bg-gray-800/60 border border-gray-700/50 rounded-lg text-white"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>

            {/* Sizes */}
            <div className="flex flex-col gap-3">
              <p className="text-lg font-semibold text-gray-300">
                Select Sizes
              </p>
              <div className="flex gap-3 flex-wrap">
                {["S", "M", "L", "XL", "XXL"].map((size) => (
                  <div
                    key={size}
                    className={`px-5 py-2 rounded-lg text-base border-2 cursor-pointer transition-all duration-200 ${
                      sizes.includes(size)
                        ? "bg-cyan-700/50 text-white border-cyan-500/70 shadow-md"
                        : "bg-gray-800/60 text-gray-300 border-gray-700/50 hover:border-gray-600/70"
                    }`}
                    onClick={() => toggleSize(size)}
                  >
                    {size}
                  </div>
                ))}
              </div>
              {sizeError && (
                <p className="text-red-400 text-sm mt-2">{sizeError}</p>
              )}
            </div>

            {/* Bestseller */}
            <div className="flex items-center gap-3 mt-4">
              <input
                type="checkbox"
                checked={bestseller}
                onChange={() => setBestSeller((prev) => !prev)}
                className="w-5 h-5 cursor-pointer form-checkbox text-cyan-500 bg-gray-800 border-gray-700 rounded"
              />
              <label className="text-lg font-semibold text-gray-300">
                Add to Best Seller
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="mt-6 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-700 hover:to-blue-800 text-white text-lg font-bold flex items-center justify-center gap-3 transition-all duration-300 transform hover:scale-[1.01] hover:shadow-lg hover:shadow-cyan-500/30 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Adding Product...</span>
                </>
              ) : (
                "Add Product"
              )}
            </button>
          </form>
        </main>
      </div>
    </div>
  );
}

export default Add;
