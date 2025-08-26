const multer = require("multer");
const admin = require("../Schema/dataschema");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./upload"); 
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);  },
});

const upload = multer({ storage: storage }).single("file");

const save2 = async (req, res) => {

      const data = new admin({
        prodcat: req.body.prodcat,
        prod: req.body.prod,
        price: req.body.price,
        desc: req.body.desc,
        image: req.file
      });
       await data.save();
      res.status(200).json({
        message: "Connected Successfully",
      });
    } 
const find = async (req, res) => {
  admin
    .find({})
    .then((result) => {
      res.status(200).json({
        message: "Connected Successfully",
        sample: result,
      });
    })
    .catch((error) => {
      res.status(500).json({ message: error });
    });
};


const electronics = async (req, res) => {
  admin
    .find({ prodcat: "Electronics" }) 
    .then((result) => {
      res.status(200).json({
        message: "Connected Successfully",
        sample: result,
      });
    })
    .catch((error) => {
      res.status(500).json({ message: error });
    });
};
const fashion = async (req, res) => {
  admin
    .find({ prodcat: "Fashion" }) 
    .then((result) => {
      res.status(200).json({
        message: "Connected Successfully",
        sample: result,
      });
    })
    .catch((error) => {
      res.status(500).json({ message: error });
    });
};
const homeliving = async (req, res) => {
  admin
    .find({ prodcat: "Home and Living" }) 
    .then((result) => {
      res.status(200).json({
        message: "Connected Successfully",
        sample: result,
      });
    })
    .catch((error) => {
      res.status(500).json({ message: error });
    });
};
const books = async (req, res) => {
  admin
    .find({ prodcat: "Books" }) 
    .then((result) => {
      res.status(200).json({
        message: "Connected Successfully",
        sample: result,
      });
    })
    .catch((error) => {
      res.status(500).json({ message: error });
    });
};
const beauty = async (req, res) => {
  admin
    .find({ prodcat: "Beauty" }) 
    .then((result) => {
      res.status(200).json({
        message: "Connected Successfully",
        sample: result,
      });
    })
    .catch((error) => {
      res.status(500).json({ message: error });
    });
};
const sports = async (req, res) => {
  admin
    .find({ prodcat: "Sports" }) 
    .then((result) => {
      res.status(200).json({
        message: "Connected Successfully",
        sample: result,
      });
    })
    .catch((error) => {
      res.status(500).json({ message: error });
    });
};

const deletebyid = async (req, res) => {
  const id = req.params.id;
  admin
    .findByIdAndDelete(id)
    .then(() => {
      res.status(200).json({
        message: "Deleted Successfully",
      });
    })
    .catch((error) => {
      res.status(500).json({ message: error });
    });
};
const findOne = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "Product ID is required." });
    }

    const product = await admin.findById(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found." });
    }

    res.status(200).json(product);
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const updatebyid = async (req, res) => {
  const id = req.params.id;
  const { prodcat, prod, price, desc } = req.body;

  const updateData = { prodcat, prod, price, desc };

  if (req.file) {
    updateData.image = req.file;
  }

  try {
    const updatedProduct = await admin.findByIdAndUpdate(id, updateData, { new: true });
    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found." });
    }
    res.status(200).json({ message: "Updated successfully", sample: updatedProduct });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = {
  save2,
  find,
  deletebyid,upload,electronics,fashion,homeliving,books,beauty,sports,findOne,updatebyid
};
