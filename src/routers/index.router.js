import productsRouter from "./products.router.js";
import { Router } from "express";

const products = productsRouter
const router = Router();

router.use('/products', products)

export default router