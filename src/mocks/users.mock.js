import { generarUsuarioPrueba } from '../utils/datos.mocking.js'
import { hashPassword } from '../utils/hashPassword.js'
import userService from '../services/users.service.js'
import { mockLimits } from '../utils/constants.js'

const users = []

async function crearUsers(cant) {
    for (let i = 0; i < cant; i++) {
        const user = generarUsuarioPrueba()
        user.password = await hashPassword(user.password)
        users.push(user)
    }
}

export async function getUsers(req, res) {
    try {
        const cant = Number(req.query.cant)
        if (cant < mockLimits.min || cant > mockLimits.max) {
            throw new Error("La cantidad de usuarios a generar debe ser un numero psotivo entre 1 y 50")
        }
        await crearUsers(cant)
        res.json({ status: 'success', payload: users })
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message })
    }
}


export async function insertMockUsers(req, res) {
    try {
        const cant = Number(req.query.cant)
        if (cant < mockLimits.min || cant > mockLimits.max) {
            throw new Error("La cantidad de usuarios a generar debe ser un numero psotivo entre 1 y 50")
        }

        await crearUsers(cant)
        await userService.createMany(users)
        res.json({ status: 'success', payload: `${cant} usuarios creados` })
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message })
    }
}