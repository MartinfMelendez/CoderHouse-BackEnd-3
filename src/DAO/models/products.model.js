import mongoose from "mongoose";
import { products_status } from "../../utils/products.constants.js";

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
        enum: [products_status.AVAILABLE, products_status.OUT_OF_STOCK, products_status.DISCONTINUED],
        default: products_status.AVAILABLE
    }
})

const productsModel = mongoose.model('Products', productsSchema)

export default productsModel