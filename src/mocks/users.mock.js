import { generarUsuarioPrueba } from '../utils/datos.mocking.js'
import { hashPassword } from '../utils/hashPassword.js'
import userService from '../services/users.service.js'

const users = []
for (let i = 0; i < 10; i++) {
    const user = generarUsuarioPrueba()
    user.password = await hashPassword(user.password)
    users.push(user)
}

export async function getUsers(req, res) {
    try {
        res.json({ status: 'success', payload: users })
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message })
    }
}


export async function insertMockUsers(req, res) {
    try {
        await userService.createMany(users)
        res.json({ status: 'success', payload: '10 usuarios creados' })
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message })
    }
}