import productsModel from "../models/products.model.js";

class ProductsMongo {
    constructor() {
        this.model = productsModel
    }

    async create(product) {
        return await this.model.create(product)
    }

    async getAll() {
        return await this.model.find()
    }

    async getById(id) {
        return await this.model.findById(id)
    }
}

export default ProductsMongo