import ProductsController from '../controllers/products.controller.js'
import { Router } from 'express'

const productsController = new ProductsController()

const productsRouter = Router();

productsRouter.get('/', productsController.getAll)
productsRouter.get('/:id', productsController.getById)
productsRouter.post('/create', productsController.create)
productsRouter.delete('/:id', productsController.deleteById)

export default productsRouter