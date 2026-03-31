import React, { useContext, useEffect, useState } from "react";
import Nav from "../component/Nav";
import Sidebar from "../component/Sidebar";
import { authDataContext } from "../context/AuthContext";
import axios from "axios";
import {
  FaTrashAlt,
  FaSpinner,
  FaInfoCircle,
  FaCheckCircle,
  FaTimesCircle,
  FaQuestionCircle,
} from "react-icons/fa";

function Lists() {
  const [list, setList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [productIdToRemove, setProductIdToRemove] = useState(null);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");
  const [notificationType, setNotificationType] = useState("success");

  const { serverUrl } = useContext(authDataContext);

  const fetchList = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await axios.get(serverUrl + "/api/product/list");
      setList(result.data);
    } catch (err) {
      console.error("Failed to fetch product list:", err);
      setError("Failed to load products. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveClick = (id) => {
    setProductIdToRemove(id);
    setShowConfirmModal(true);
  };

  const confirmRemove = async () => {
    setShowConfirmModal(false);
    if (!productIdToRemove) return;

    try {
      const result = await axios.post(
        `${serverUrl}/api/product/remove/${productIdToRemove}`,
        {},
        { withCredentials: true }
      );

      if (result.status === 200) {
        setNotificationMessage("Product removed successfully!");
        setNotificationType("success");
        setShowNotification(true);
        fetchList();
      } else {
        setNotificationMessage("Failed to remove product.");
        setNotificationType("error");
        setShowNotification(true);
      }
    } catch (err) {
      console.error("Failed to remove product:", err);
      setNotificationMessage("Error removing product. Please try again.");
      setNotificationType("error");
      setShowNotification(true);
    } finally {
      setProductIdToRemove(null);
      setTimeout(() => setShowNotification(false), 3000);
    }
  };

  const cancelRemove = () => {
    setShowConfirmModal(false);
    setProductIdToRemove(null);
  };

  useEffect(() => {
    fetchList();
  }, []);

  const truncateDescription = (description, wordLimit) => {
    const words = description.split(" ");
    return words.length > wordLimit
      ? words.slice(0, wordLimit).join(" ") + "..."
      : description;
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
            notificationType === "success" ? "bg-green-600/90" : "bg-red-600/90"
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

      {/* Confirm Delete Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900/90 border border-gray-700/50 backdrop-blur-md rounded-xl p-6 max-w-sm w-full text-center shadow-xl">
            <FaQuestionCircle className="text-cyan-500 text-4xl mx-auto mb-4" />
            <p className="text-white text-lg mb-6">
              Are you sure you want to remove this product?
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={confirmRemove}
                className="px-6 py-3 rounded-lg bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold shadow-md"
              >
                Confirm
              </button>
              <button
                onClick={cancelRemove}
                className="px-6 py-3 rounded-lg bg-gray-700/50 border border-gray-600/50 text-gray-300 hover:bg-gray-600/70 hover:text-white font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex">
        <div className="hidden md:block w-72 lg:w-80 flex-shrink-0" />
        <main className="flex-1 min-h-screen pt-16 md:pt-20 p-4 md:p-6 lg:p-8">
          <div className="w-full max-w-6xl mx-auto">
            <h1 className="text-3xl sm:text-4xl font-bold text-white bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-8 text-center md:text-left">
              Product Catalog
            </h1>

            {isLoading ? (
              <div className="flex justify-center items-center h-64">
                <FaSpinner className="animate-spin text-cyan-500 text-4xl" />
                <p className="ml-4 text-lg text-gray-400">Loading products...</p>
              </div>
            ) : error ? (
              <div className="flex justify-center items-center h-64 text-red-400 text-lg">
                <p>{error}</p>
              </div>
            ) : list.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {list.map((item) => (
                  <div
                    key={item._id}
                    className="bg-gray-900/70 border border-gray-700/50 rounded-xl shadow-md p-4 flex flex-col hover:shadow-cyan-500/20 hover:scale-[1.01] transition-all"
                  >
                    <div className="flex flex-col sm:flex-row gap-4 mb-4">
                      <div className="w-32 h-32 rounded-lg overflow-hidden border border-gray-600">
                        <img
                          src={item.image1}
                          alt={item.name}
                          className="w-full h-full object-contain p-1"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-white mb-1">
                          {item.name}
                        </h3>
                        <p className="text-gray-400 text-sm mb-1">
                          Category: {item.category} ({item.subCategory})
                        </p>
                        <p className="text-cyan-400 text-lg font-bold mb-2">
                          Rs {item.price}
                        </p>
                        <p className="text-gray-500 text-xs">
                          Sizes: {item.sizes.join(", ")}
                        </p>
                      </div>
                    </div>

                    <p className="text-gray-300 text-sm mb-4">
                      <span className="text-gray-400 font-semibold">Description: </span>
                      {truncateDescription(item.description, 20)}
                    </p>

                    <div className="flex justify-end mt-auto">
                      <button
                        onClick={() => handleRemoveClick(item._id)}
                        className="p-3 rounded-full bg-red-600/70 hover:bg-red-700 text-white shadow-md hover:shadow-red-500/30 cursor-pointer"
                      >
                        <FaTrashAlt />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col justify-center items-center h-64 text-gray-400 text-lg">
                <FaInfoCircle className="text-4xl mb-4" />
                <p>No products available yet.</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default Lists;
