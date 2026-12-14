import usersMongo from '../DAO/mongo/users.mongo.js'

class UsersRepository {

    async create(user) {
        return usersMongo.create(user)
    }

    async createMany(users) {
        return usersMongo.createMany(users)
    }

    async getAll() {
        return usersMongo.getAll()
    }

    async getByEmail(email) {
        return usersMongo.getByEmail(email)
    }

    async paginate(filter = {}, options = {}) {

        return await usersMongo.paginate(filter, options)
    }

    async updateByEmail(email, user) {
        return usersMongo.updateByEmail(email, user)
    }

    async deleteByEmail(email) {
        return usersMongo.deleteByEmail(email)
    }
}

const usersRepository = new UsersRepository()
export default usersRepository