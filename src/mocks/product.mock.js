import { generarProductoPrueba } from '../utils/datos.mocking.js'

const products = []
for (let i = 0; i < 10; i++) {
    products.push(generarProductoPrueba())
}   