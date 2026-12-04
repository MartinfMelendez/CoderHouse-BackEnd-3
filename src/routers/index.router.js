import { Router } from "express";
import productsRouter from "./products.router.js";
import usersRouter from "./users.router.js";

const router = Router();
const products = productsRouter
const users = usersRouter

router.use('/products', products)
router.use('/users', users)

export default router