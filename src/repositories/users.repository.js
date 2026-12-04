import usersMongo from '../DAO/mongo/users.mongo.js'

class UsersRepository {
    async getAll() {
        return usersMongo.getAll()
    }
}

const usersRepository = new UsersRepository()
export default usersRepository