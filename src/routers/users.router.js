import { Router } from 'express'
import usersController from '../controllers/users.controller.js'

const userRouter = Router()


userRouter.get('/', usersController.getAll)
userRouter.get('/paginate', usersController.pagination)
userRouter.get('/:email', usersController.getByEmail)
userRouter.post('/create', usersController.create)
userRouter.put('/:email', usersController.updateByEmail)
userRouter.delete('/:email', usersController.deleteByEmail)


export default userRouter