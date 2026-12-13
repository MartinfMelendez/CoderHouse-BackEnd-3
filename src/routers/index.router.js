import { Router } from "express";
import productsRouter from "./products.router.js";
import usersRouter from "./users.router.js";
import mockingRouter from "./mocking.router.js";
import env from "../config/variablesEnv.js";

const router = Router();
const products = productsRouter
const users = usersRouter

router.use('/products', products)
router.use('/users', users)

if (env.NODE_ENV === 'development') {
    router.use('/mocking', mockingRouter)
}


export default router