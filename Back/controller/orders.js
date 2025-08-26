const Order = require("../Schema/orderschema");

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("userId", "Name email")  
      .populate("items.productId")
      .lean();

    res.status(200).json({ orders });
  } catch (error) {
    console.error("Get all orders error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { getAllOrders };
