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

    async getByName(name) {
        return await this.model.findOne({ name: name })
    }

    async deleteById(id) {
        return await this.model.findByIdAndDelete(id)
    }
}

export default ProductsMongo