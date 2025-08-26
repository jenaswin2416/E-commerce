const Cart = require("../Schema/cartschema");
const Product = require("../Schema/dataschema");

const addToCart = async (req, res) => {
  console.log("INCOMING /add request body:", req.body);
  try {
    const { productId, quantity, userId } = req.body;

    if (!userId) {
      console.log("UserId missing in request body");
      return res.status(401).json({ message: "User not authenticated" });
    }

    if (!productId) {
      console.log("ProductId missing in request body");
      return res.status(400).json({ message: "Product ID required" });
    }

    const product = await Product.findById(productId);
    if (!product) {
      console.log(`Product not found for ID: ${productId}`);
      return res.status(404).json({ message: "Product not found" });
    }

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      console.log(`No existing cart found for userId ${userId}, creating new cart`);
      cart = new Cart({
        userId,
        items: [{ productId, quantity }],
        totalPrice: product.price * quantity,
      });
    } else {
      const itemIndex = cart.items.findIndex(
        (item) => item.productId.toString() === productId
      );

      if (itemIndex > -1) {
        console.log(`Product exists in cart, updating quantity`);
        cart.items[itemIndex].quantity += quantity;
      } else {
        console.log(`Product not in cart, adding new item`);
        cart.items.push({ productId, quantity });
      }

      cart.totalPrice += product.price * quantity;
    }

    await cart.save();
    const populatedCart = await Cart.findOne({ userId }).populate("items.productId");

    console.log("Cart saved successfully, sending response");
    res.status(200).json({ message: "Item added to cart", cart: populatedCart });
  } catch (error) {
    console.error("Error in addToCart:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const getCart = async (req, res) => {
  console.log("INCOMING /cart request query:", req.query);
  try {
    const { userId } = req.query;
    if (!userId) {
      console.log("UserId missing in query");
      return res.status(401).json({ message: "User not authenticated" });
    }

    const cart = await Cart.findOne({ userId }).populate("items.productId");
    if (!cart) {
      console.log(`No cart found for userId ${userId}`);
      return res.status(200).json({ cart: { items: [], totalPrice: 0 } });
    }
    console.log("Cart found, sending response");
    res.status(200).json({ cart });
  } catch (error) {
    console.error("Error in getCart:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const updateCartItem = async (req, res) => {
  console.log("INCOMING /update request body:", req.body);
  try {
    const { productId, quantity, userId } = req.body;
    if (!userId) {
      console.log("UserId missing in request body");
      return res.status(401).json({ message: "User not authenticated" });
    }

    const cart = await Cart.findOne({ userId }).populate("items.productId");
    if (!cart) {
      console.log(`No cart found for userId ${userId}`);
      return res.status(404).json({ message: "Cart not found" });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.productId._id.toString() === productId
    );
    if (itemIndex === -1) {
      console.log(`Item with productId ${productId} not found in cart`);
      return res.status(404).json({ message: "Item not found" });
    }

    const product = await Product.findById(productId);
    cart.totalPrice += (quantity - cart.items[itemIndex].quantity) * product.price;
    cart.items[itemIndex].quantity = quantity;

    await cart.save();
    console.log("Quantity updated, sending response");
    res.status(200).json({ message: "Quantity updated", cart });
  } catch (error) {
    console.error("Error in updateCartItem:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const removeFromCart = async (req, res) => {
  console.log("INCOMING /remove request params & query:", req.params, req.query);
  try {
    const { productId } = req.params;
    const { userId } = req.query;

    if (!userId) {
      console.log("UserId missing in query");
      return res.status(401).json({ message: "User not authenticated" });
    }

    const cart = await Cart.findOne({ userId }).populate("items.productId");
    if (!cart) {
      console.log(`No cart found for userId ${userId}`);
      return res.status(404).json({ message: "Cart not found" });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.productId._id.toString() === productId
    );
    if (itemIndex === -1) {
      console.log(`Item with productId ${productId} not found in cart`);
      return res.status(404).json({ message: "Item not found" });
    }

    const itemPrice = cart.items[itemIndex].productId.price * cart.items[itemIndex].quantity;
    cart.totalPrice -= itemPrice;
    cart.items.splice(itemIndex, 1);

    await cart.save();
    console.log("Item removed, sending response");
    res.status(200).json({ message: "Item removed", cart });
  } catch (error) {
    console.error("Error in removeFromCart:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

module.exports = { addToCart, getCart, updateCartItem, removeFromCart };
