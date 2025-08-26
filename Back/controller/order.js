const Order = require("../Schema/orderschema");
const Cart = require("../Schema/cartschema");
const Product = require("../Schema/dataschema");

const buyNow = async (req, res) => {
  console.log("INCOMING /buynow (order all items):", req.body);
  try {
    const { userId, items, totalPrice } = req.body;
    if (!userId || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Missing order info" });
    }


    const order = new Order({
      userId,
      items,
      totalPrice,
      status: "Placed",
    });

    await order.save();

    await Cart.findOneAndUpdate(
      { userId },
      { items: [], totalPrice: 0 }
    );

    res.status(200).json({ message: "Purchase successful!", order });
  } catch (error) {
    console.error("Error in buyNow:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const orderHistory = async (req, res) => {
  console.log("INCOMING /orders request query:", req.query);
  try {
    const { userId } = req.query;
    if (!userId) return res.status(401).json({ message: "User not authenticated" });

    const orders = await Order.find({ userId })
      .populate("items.productId")
      .sort({ orderDate: -1 });

    res.status(200).json({ orders });
  } catch (error) {
    console.error("Error in orderHistory:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

module.exports = { buyNow, orderHistory };
