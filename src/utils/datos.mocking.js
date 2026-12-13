import { faker } from '@faker-js/faker'

export function generarUsuarioPrueba() {

    return {
        first_name: faker.name.firstName(),
        last_name: faker.name.lastName(),
        email: faker.internet.email(),
        password: faker.internet.password(),
        role: faker.helpers.arrayElement(['user', 'admin'])
    }

}


export function generarProductoPrueba() {

    return {
        name: faker.commerce.productName(),
        price: faker.commerce.price(),
        category: faker.commerce.department(),
        status: faker.helpers.arrayElement(['available', 'out_of_stock', 'discontinued'])
    }
}