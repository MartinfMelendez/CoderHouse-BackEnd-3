import ProductsMongo from "../DAO/mongo/products.mongo.js";

const productsMongo = new ProductsMongo();
class ProductsRepository {

    async getAll() {
        return productsMongo.getAll();
    }

}


export default ProductsRepository