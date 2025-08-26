const Wishlist = require("../Schema/wishschema");
const Data = require("../Schema/dataschema");

const addToWishlist = async (req, res) => {
  const userId = req.user?.id || req.body.userId;
  const { productId } = req.body;

  if (!userId || !productId) {
    return res.status(400).json({ message: "UserId or productId missing" });
  }

  try {
    const product = await Data.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    let wishlist = await Wishlist.findOne({ user: userId });
    if (!wishlist) {
      wishlist = new Wishlist({ user: userId, products: [productId] });
    } else {
      if (!wishlist.products.includes(productId)) {
        wishlist.products.push(productId);
      } else {
        return res.status(409).json({ message: "Product already in wishlist" });
      }
    }
    await wishlist.save();
    res.status(200).json(wishlist);
  } catch (error) {
    console.error("Add to wishlist error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const getWishlist = async (req, res) => {
  const userId = req.body.userId || req.user?.id;
  if (!userId) return res.status(400).json({ message: "User ID missing" });

  try {
    const wishlist = await Wishlist.findOne({ user: userId }).populate("products");
    if (!wishlist) return res.status(200).json({ products: [] });
    res.status(200).json({ products: wishlist.products });
  } catch (error) {
    console.error("Get wishlist error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
const removeFromWishlist = async (req, res) => {
  const userId = req.body.userId || req.user?.id;
  const { productId } = req.body;

  if (!userId || !productId) {
    return res.status(400).json({ message: "UserId or productId missing" });
  }

  try {
    const wishlist = await Wishlist.findOne({ user: userId });
    if (!wishlist) return res.status(404).json({ message: "Wishlist not found" });

    const index = wishlist.products.indexOf(productId);
    if (index === -1) {
      return res.status(404).json({ message: "Product not found in wishlist" });
    }

    wishlist.products.splice(index, 1); 
    await wishlist.save();

    res.status(200).json({ message: "Product removed from wishlist" });
  } catch (error) {
    console.error("Remove from wishlist error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { addToWishlist, getWishlist, removeFromWishlist };
