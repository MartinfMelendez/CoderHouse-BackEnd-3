import ProductsService from "../services/products.service.js";


const productsService = new ProductsService()
class ProductsController {
    async getAll(req, res, next) {
        try {
            const allProducts = await productsService.getAll()
            res.status(200).json({ "Status": "success", "payload": allProducts })
        } catch (error) {
            next(error)
        }
    }
}

export default ProductsController