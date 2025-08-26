const express = require('express');
const router = express.Router();

const login = require('./controller/login')
const data = require('./controller/data')
const cart = require('./controller/cart');
const order = require('./controller/order')
const wish = require('./controller/wish');
const orders = require ('./controller/orders')
const multer = require('multer');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./upload");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});
const upload = multer({ storage: storage });
router.get('/Login', (req, res) => {
  res.send(" Hello, Welcome ");
});

router.post('/save',login.save)
router.post('/login',login.login)
router.get('/findbyid/:id',login.findbyid)

router.post('/save2',data.upload,data.save2)
router.post('/electronics',data.electronics)
router.post('/find',data.find)
router.post('/fashion',data.fashion)
router.post('/homeliving',data.homeliving)
router.post('/books',data.books)
router.post('/beauty',data.beauty)
router.post('/sports',data.sports)
router.post('/findone/:id',data.findOne)
router.delete('/delete/:id',data.deletebyid)
router.post('/update/:id', upload.single('file'), data.updatebyid);

router.get("/cart", cart.getCart);
router.post("/add", cart.addToCart);
router.put("/update", cart.updateCartItem);
router.delete("/remove/:productId", cart.removeFromCart);

router.post("/buynow", order.buyNow);        
router.get("/orders", order.orderHistory);


router.post("/addwish", wish.addToWishlist);
router.post("/wishlist/me", wish.getWishlist);
router.post("/removewish", wish.removeFromWishlist);

router.get("/adorder", orders.getAllOrders);

module.exports=router;