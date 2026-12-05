import { Router } from 'express'
import usersController from '../controllers/users.controller.js'

const userRouter = Router()


userRouter.get('/', usersController.getAll)
userRouter.get('/:email', usersController.getByEmail)
userRouter.post('/create', usersController.create)


export default userRouter