import { Router } from 'express'
import { getUsers, insertMockUsers } from '../mocks/users.mock.js'

const mockingRouter = Router()


mockingRouter.get('/users', getUsers)
mockingRouter.post('/users/seed', insertMockUsers)

export default mockingRouter