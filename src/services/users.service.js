import usersRepository from "../repositories/users.repository.js";
import APIError from "../utils/ErrorAPI.js";
import { userSchema, userUpdateSchema } from "../utils/user.create.js";
import { hashPassword } from "../utils/hashPassword.js";

class UsersService {

    async create(user) {
        const parsedUser = userSchema.safeParse(user);

        if (!parsedUser.success) {
            throw new APIError("Datos del usuario inválidos", parsedUser.error.issues.map(issue => issue.message).join(', '), 400);
        }

        const existingUser = await usersRepository.getByEmail(parsedUser.data.email);

        if (existingUser) {
            throw new APIError(`Ya existe un usuario con el correo electrónico: ${parsedUser.data.email}`, 409);
        }

        const hashedPassword = await hashPassword(parsedUser.data.password);
        parsedUser.data.password = hashedPassword;

        const userCreate = await usersRepository.create(parsedUser.data);

        return { "name": userCreate.first_name, "last_name": userCreate.last_name, "email": userCreate.email };
    }

    async createMany(users) {
        const parsedUsers = users.map(user => userSchema.safeParse(user));
        const validUsers = parsedUsers.filter(result => result.success).map(result => result.data);
        return usersRepository.createMany(validUsers);
    }


    async getAll() {
        const users = await usersRepository.getAll();
        return users.map(user => {
            const { password, role, ...userData } = user.toObject();
            return userData;
        });
    }

    async paginate(page, limit) {
        const options = {
            page,
            limit,
            select: '-password',
            lean: true
        }

        const result = await usersRepository.paginate({}, options)

        return result
    }

    async getByEmail(email) {

        const existingUser = await usersRepository.getByEmail(email);

        if (!existingUser) {
            throw new APIError(`No se encontró un usuario con el correo electrónico: ${email}`, 404);
        }

        return { "name": existingUser.first_name, "last_name": existingUser.last_name, "email": existingUser.email };
    }

    async updateByEmail(email, user) {
        const existingUser = await usersRepository.getByEmail(email);
        if (!existingUser) {
            throw new APIError(`No se encontró un usuario con el correo electrónico: ${email}`, 404);
        }

        const parsedUser = userUpdateSchema.safeParse(user);
        if (!parsedUser.success) {
            throw new APIError("Datos del usuario inválidos", parsedUser.error.issues.map(issue => issue.message).join(', '), 400);
        }

        return usersRepository.updateByEmail(existingUser.email, { "first_name": parsedUser.data.first_name, "last_name": parsedUser.data.last_name, "email": parsedUser.data.email });
    }

    async deleteByEmail(email) {
        const existingUser = await usersRepository.getByEmail(email);
        if (!existingUser) {
            throw new APIError(`No se encontró un usuario con el correo electrónico: ${email}`, 404);
        }
        return usersRepository.deleteByEmail(email);
    }
}

const userService = new UsersService()
export default userService