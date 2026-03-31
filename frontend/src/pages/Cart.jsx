import React, { useContext, useEffect, useState } from "react";
import { shopDataContext } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";
import {RiDeleteBin6Line}  from 'react-icons/ri';

function Cart() {
  const { products, cartItem, updateQuantity } = useContext(shopDataContext);
  const [cartData, setCartData] = useState([]);
  const navigate = useNavigate();
  const {delivery_fee, getCartAmount}  = useContext(shopDataContext);

  useEffect(() => {
    const tempData = [];
    for (const items in cartItem) {
      for (const item in cartItem[items]) {
        if (cartItem[items][item] > 0) {
          tempData.push({
            _id: items,
            size: item,
            quantity: cartItem[items][item],
          });
        }
      }
    }
    setCartData(tempData);
  }, [cartItem]);

  return (
    <div>
      <div>
        <span>YOUR</span>
        <span>CART</span>
      </div>
      <div>
        {cartData.map((item, index) => {
          const productData = products.find(
            (product) => product._id === item._id
          );
          return (
            <div key={index}>
              <div>
                <img src={productData.image1} alt="" />
              </div>
              <div>
                <p>{productData.name}</p>
                <p>{item.size}</p>
              </div>
              <div>
              <input type="number" min ={1} defaultValue={item.quantity} 
              onChange={(e) => e.target.value === ' ' || e.target.value === '0' ? null : updateQuantity(item._id, item.size, Number(e.target.value))}/>
            <RiDeleteBin6Line  onClick={() => updateQuantity(item._id, item.size, 0)}/>
            </div>
            <div>
              <span>CART TOTAL</span>
              <div>
                <span> RS {getCartAmount()}.00</span>
                <span>delivery Fee : RS {delivery_fee}.00 for purchases below 5000 else free</span>
                <span>RS {getCartAmount() ===  1000 ? getCartAmount() + delivery_fee : getCartAmount()}.00</span>
              <button onClick={() => {if (cartData.length > 0){
                navigate("/placeholder")
              }
                else{
                  alert("cart is empty")
                }
              
              }}></button>
              </div>
            </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Cart;
