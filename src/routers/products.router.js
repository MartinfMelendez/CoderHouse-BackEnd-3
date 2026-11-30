import ProductsController from '../controllers/products.controller.js'
import { Router } from 'express'

const productsController = new ProductsController()

const productsRouter = Router();

productsRouter.get('/', productsController.getAll)

export default productsRouter