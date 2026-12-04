import usersRepository from "../repositories/users.repository.js";

class UsersService {
    async getAll() {
        return usersRepository.getAll()
    }
}

const userService = new UsersService()
export default userService