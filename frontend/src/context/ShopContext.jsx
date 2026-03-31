import React, { createContext, useContext, useEffect, useState } from "react";
import { authDataContext } from "./authContext";
import axios from "axios";
import { userDataContext } from "./UserContext";

export const shopDataContext = createContext();

function ShopContext({ children }) {
  let [products, setProducts] = useState([]);
  let { serverUrl } = useContext(authDataContext);
  let [search, setSearch] = useState("");
  let [showSearch, setShowSearch] = useState(false);
  let { userData } = useContext(userDataContext);

  let [globalSearchTerm, setGlobalSearchTerm] = useState(""); // Global search term from nav
  let [isGlobalSearchActive, setIsGlobalSearchActive] = useState(false); // Flag to indicate if global search is active

  let [cartItem, setCartItem] = useState({});

  let delivery_fee = 150;

  const getProducts = async () => {
    try {
      let result = await axios.get(serverUrl + "/api/product/list");
      console.log(result.data);
      setProducts(result.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  const triggerGlobalSearch = (searchTerm) => {
    setGlobalSearchTerm(searchTerm);
    setIsGlobalSearchActive(true);
  };

  const clearGlobalSearch = () => {
    setGlobalSearchTerm("");
    setIsGlobalSearchActive(false);
    setSearch("");
  };

  const addToCart = async (itemId, sizes) => {
    // Return a promise with success/failure status
    return new Promise(async (resolve, reject) => {
      try {
        if (!sizes || (Array.isArray(sizes) && sizes.length === 0)) {
          resolve({
            success: false,
            message: "Please select at least one size"
          });
          return;
        }

        let cartData = structuredClone(cartItem);

        const addSingleSize = (id, size) => {
          if (cartData[id]) {
            if (cartData[id][size]) {
              cartData[id][size] += 1;
            } else {
              cartData[id][size] = 1;
            }
          } else {
            cartData[id] = {};
            cartData[id][size] = 1;
          }
        };

        if (Array.isArray(sizes)) {
          sizes.forEach((size) => addSingleSize(itemId, size));
        } else {
          addSingleSize(itemId, sizes);
        }

        // Update local cart state
        setCartItem(cartData);
        console.log(cartData);

        if (userData) {
          try {
            console.log("In addToCart - sending to backend");
            let result = await axios.post(
              serverUrl + "/api/cart/add",
              { itemId, sizes },
              { withCredentials: true }
            );
            console.log("Add to backend successfully", result.data);
            
            // Return success response from backend
            resolve({
              success: true,
              message: result.data.message || "Item(s) added to cart successfully!"
            });
          } catch (error) {
            console.log("Backend error:", error);
            
            // Revert local cart state on backend failure
            setCartItem(cartItem);
            
            // Return error response
            resolve({
              success: false,
              message: error.response?.data?.message || "Failed to add item(s) to cart"
            });
          }
        } else {
          // User not logged in - this should be handled in ProductDetail
          resolve({
            success: false,
            message: "Please login to add items to cart"
          });
        }
      } catch (error) {
        console.log("Unexpected error:", error);
        reject({
          success: false,
          message: "An unexpected error occurred"
        });
      }
    });
  };

  const getUserCart = async () => {
    try {
      const result = await axios.post(
        serverUrl + "/api/cart/get",
        {},
        { withCredentials: true }
      );
      setCartItem(result.data.cartData);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (userData) {
      getUserCart();
    }
  }, [userData]);

  const getCartCount = () => {
    let totalCount = 0;
    for (const items in cartItem) {
      for (const item in cartItem[items]) {
        try {
          if (cartItem[items][item] > 0) {
            totalCount += cartItem[items][item];
          }
        } catch (error) {
          console.log("Cart Item Count Error");
        }
      }
    }
    return totalCount;
  };

  const updateQuantity = async (itemId, size, quantity) => {
    try {
      let cartData = structuredClone(cartItem);
      cartData[itemId][size] = quantity;
      setCartItem(cartData);

      if (userData) {
        try {
          await axios.post(
            serverUrl + "/api/cart/update",
            { itemId, size, quantity },
            { withCredentials: true }
          );
          console.log("Update quantity successfully");
        } catch (error) {
          console.log(error);
          // Revert on error
          setCartItem(cartItem);
        }
      }
    } catch (error) {
      console.log("Update quantity error:", error);
    }
  };

  const getCartAmount = () => {
    let totalAmount = 0;
    for (const items in cartItem) {
      let itemInfo = products.find((product) => product._id === items); // Fixed: use _id instead of id
      for (const item in cartItem[items]) {
        try {
          if (cartItem[items][item] > 0) {
            totalAmount += itemInfo.price * cartItem[items][item]; // Fixed: use += instead of =
          }
        } catch (error) {
          console.log("Cart Item Price Error");
        }
      }
    }
    return totalAmount; // Return the calculated amount
  };

  let value = {
    products,
    delivery_fee,
    getProducts,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    globalSearchTerm,
    setGlobalSearchTerm,
    isGlobalSearchActive,
    triggerGlobalSearch,
    clearGlobalSearch,
    cartItem,
    setCartItem,
    getCartCount,
    addToCart,
    updateQuantity,
    getCartAmount
  };

  return (
    <div>
      <shopDataContext.Provider value={value}>
        {children}
      </shopDataContext.Provider>
    </div>
  );
}

export default ShopContext;

