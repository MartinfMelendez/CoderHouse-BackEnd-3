import ProductsMongo from "../DAO/mongo/products.mongo.js";

const productsMongo = new ProductsMongo();
class ProductsRepository {

    async getAll() {
        return productsMongo.getAll();
    }

    async getById(id) {
        return productsMongo.getById(id);
    }
}


export default ProductsRepository