import ProductsMongo from "../DAO/mongo/products.mongo.js";

const productsMongo = new ProductsMongo();
class ProductsRepository {

    async create(product) {
        return productsMongo.create(product);
    }

    async getAll() {
        return productsMongo.getAll();
    }

    async getById(id) {
        return productsMongo.getById(id);
    }

    async getByName(name) {
        return productsMongo.getByName(name);
    }

    async deleteById(id) {
        return productsMongo.deleteById(id);
    }
}


export default ProductsRepository