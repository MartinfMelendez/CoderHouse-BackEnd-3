import ProductsRepository from "../repositories/products.repository.js";
import APIError from "../utils/ErrorAPI.js";
import { productSchema } from "../utils/product.create.js";

const productsRepository = new ProductsRepository();

class ProductsService {

    async create(product) {
        const parsedProduct = productSchema.safeParse(product);
        if (!parsedProduct.success) {
            throw new APIError(`Datos del producto invalidos: ${parsedProduct.error.issues.map(issue => issue.message).join(', ')}`, 400);
        }

        const existingProduct = await productsRepository.getByName(parsedProduct.data.name);
        if (existingProduct) {
            throw new APIError(`El producto con nombre ${parsedProduct.data.name} ya existe`, 409);
        }

        return productsRepository.create(parsedProduct.data);
    }

    async getAll() {
        return productsRepository.getAll()
    }

    async getById(id) {
        const product = await productsRepository.getById(id);
        if (!product) {
            throw new APIError("Producto no encontrado", 404);
        }
        return product;
    }

    async getByName(name) {
        return productsRepository.getByName(name);
    }

    async deleteById(id) {
        const product = await productsRepository.getById(id);
        if (!product) {
            throw new APIError("Producto no encontrado", 404);
        }
        return productsRepository.deleteById(id);
    }
}


export default ProductsService