import ProductsRepository from "../repositories/products.repository.js";
import { productSchema } from "../utils/product.create.js";

const productsRepository = new ProductsRepository();

class ProductsService {

    async create(product) {
        const parsedProduct = productSchema.safeParse(product);
        if (!parsedProduct.success) {
            throw new Error(`Datos del producto invalidos: ${parsedProduct.error.message}`);
        }
        return productsRepository.create(parsedProduct.data);
    }

    async getAll() {
        return productsRepository.getAll()
    }

    async getById(id) {
        return productsRepository.getById(id)
    }
}


export default ProductsService