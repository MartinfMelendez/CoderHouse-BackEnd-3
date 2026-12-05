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

    async getById(req, res, next) {
        try {
            const { id } = req.params
            const product = await productsService.getById(id)
            res.status(200).json({ "Status": "success", "payload": product })
        } catch (error) {
            next(error)
        }
    }
}

export default ProductsController