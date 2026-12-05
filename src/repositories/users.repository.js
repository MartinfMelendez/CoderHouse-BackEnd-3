import usersMongo from '../DAO/mongo/users.mongo.js'

class UsersRepository {

    async create(user) {
        return usersMongo.create(user)
    }

    async getAll() {
        return usersMongo.getAll()
    }

    async getByEmail(email) {
        return usersMongo.getByEmail(email)
    }
    async deleteByEmail(email) {
        return usersMongo.deleteByEmail(email)
    }
}

const usersRepository = new UsersRepository()
export default usersRepository