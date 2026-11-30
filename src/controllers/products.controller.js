import ProductsService from "../services/products.service.js";

const productsService = new ProductsService()
class ProductsController {
    async getAll(req, res) {
        try {
            const allProducts = await productsService.getAll()
            res.status(200).json({ "Status": "Success", "Message": allProducts })
        } catch (error) {
            throw new Error(error.message)
        }
    }
}

export default ProductsController