const mongoose = require("mongoose");
const  dataschema= new mongoose.Schema({
    prodcat: {
    type: String,
    required: true,
    },
    prod: {
    type: String,
    required: true,
    },
    price: {
    type: Number,
    required: true,
    },
    desc: {
    type: String,
    required: true,
    },
    image: {
    type: Object,
    required: true,
    },   
});
module.exports = mongoose.model("Data", dataschema);