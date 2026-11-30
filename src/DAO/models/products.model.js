import mongoose from "mongoose";
import { products_status } from "../../constants/products.constants.js";

const productsSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    category: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["AVAILABLE", "OUT_OF_STOCK", "DISCONTINUED"],
        default: products_status.AVAILABLE
    }
})

const productsModel = mongoose.model('Products', productsSchema)

export default productsModel