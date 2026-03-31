import User from "../model/userModel.js";

export const addToCart = async (req, res) => {
  try {
    const { itemId, sizes } = req.body; 
    const userData = await User.findById(req.userId);

    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    let cartData = userData.cartData || {};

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
    } else if (typeof sizes === "string") {
      addSingleSize(itemId, sizes);
    } else {
      return res.status(400).json({ message: "Invalid size format" });
    }

    await User.findByIdAndUpdate(req.userId, { cartData });

    return res.status(200).json({ message: "Item(s) added to cart" });

  } catch (error) {
    console.log("Add to Cart Error", error);
    return res.status(500).json({ message: "Add to Cart Error" });
  }
};

export const updateCart = async (req, res) => {
  try {
    const { itemId, size, quantity } = req.body;
    const userData = await User.findById(req.userId);
    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }
    let cartData = await userData.cartData

    cartData[itemId][size] = quantity

    await User.findByIdAndUpdate(req.userId, { cartData });
    return res.status(200).json({ message: "Cart updated" });

  } catch (error) {
    console.log("Update Cart Error", error);
    return res.status(500).json({ message: "Update Cart Error" });
  }
};

export const getUserCart = async (req, res) => {
  try {
    const userData = await User.findById(req.userId);
    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }
    let cartData = await userData.cartData
    return res.status(200).json( {cartData} );
  } catch (error) {
    console.log("Get User Cart Error", error);
    return res.status(500).json({ message: "Get User Cart Error" });
  }
};
