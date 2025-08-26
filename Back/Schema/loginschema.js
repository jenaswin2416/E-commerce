const mongoose = require("mongoose");
const  loginschema= new mongoose.Schema({
    Name: {
    type: String,
    required: true,
  },
  Username: {
    type: String,
    required: true,
  },
  email: {
    type: String, 
    required: true,
  },

  password: {
    type: String,
    required: true,
  },
  phno: {
    type: Number,
    required: true,
  },
  address: {
    type: String,
    required: true,
  }
});
module.exports = mongoose.model("Login", loginschema);