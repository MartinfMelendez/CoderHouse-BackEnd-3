import usersRepository from "../repositories/users.repository.js";
import APIError from "../utils/ErrorAPI.js";
import { userSchema } from "../utils/user.create.js";

class UsersService {

    async create(user) {
        const parsedUser = userSchema.safeParse(user);
        if (!parsedUser.success) {
            throw new APIError("Datos del usuario inválidos", parsedUser.error.issues.map(issue => issue.message).join(', '), 400);
        }
        const existingUser = await usersRepository.getByEmail(parsedUser.data.email);
        if (existingUser) {
            throw new APIError("Usuario ya existe", `Ya existe un usuario con el correo electrónico: ${parsedUser.data.email}`, 400);
        }
        const userCreate = await usersRepository.create(parsedUser.data);
        return usersRepository.create({ "name": userCreate.first_name, "last_name": userCreate.last_name, "email": userCreate.email });
    }

    async getAll() {
        return usersRepository.getAll()
    }

    async getByEmail(email) {

        const existingUser = await usersRepository.getByEmail(email);
        if (!existingUser) {
            throw new APIError("Usuario no encontrado", `No se encontró un usuario con el correo electrónico: ${email}`, 404);
        }

        return { "name": existingUser.first_name, "last_name": existingUser.last_name, "email": existingUser.email };
    }
}

const userService = new UsersService()
export default userService