import { faker } from '@faker-js/faker'
import { products_status } from '../utils/products.constants.js'
import { USER_ROLES } from '../utils/users.constants.js'

export const generarUsuarioPrueba = () => {

    return {
        first_name: faker.person.firstName(),
        last_name: faker.person.lastName(),
        email: faker.internet.email(),
        password: faker.internet.password(),
        role: faker.helpers.arrayElement([USER_ROLES.USER, USER_ROLES.ADMIN])
    }

}


export const generarProductoPrueba = () => {

    return {
        name: faker.commerce.productName(),
        price: faker.commerce.price(),
        category: faker.commerce.department(),
        status: faker.helpers.arrayElement([products_status.AVAILABLE, products_status.OUT_OF_STOCK, products_status.DISCONTINUED])
    }
}