import ProductsService from "../services/products.service.js";


const productsService = new ProductsService()
class ProductsController {

    async create(req, res, next) {
        try {
            const product = req.body
            const newProduct = await productsService.create(product)
            res.status(201).json({ "Status": "success", "payload": newProduct })
        }
        catch (error) {
            next(error)
        }
    }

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

    async deleteById(req, res, next) {
        try {
            const { id } = req.params
            await productsService.deleteById(id)
            res.status(200).json({ "Status": "success", "message": `Producto con id ${id} eliminado` })
        } catch (error) {
            next(error)
        }
    }
}

export default ProductsController