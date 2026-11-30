import ProductsRepository from "../repositories/products.repository.js";

const productsRepository = new ProductsRepository();

class ProductsService {
    async getAll() {
        return productsRepository.getAll()
    }
}


export default ProductsService