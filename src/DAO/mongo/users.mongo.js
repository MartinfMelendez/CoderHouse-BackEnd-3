import usersModel from '../models/users.model.js'

class UsersMongo {
    constructor() {
        this.model = usersModel
    }
    async create(user) {
        return this.model.create(user)
    }

    async createMany(users) {
        return this.model.insertMany(users)
    }

    async paginate(filters = {}, options = {}) {
        return await this.model.paginate(filters, options)
    }

    async getAll() {
        return this.model.find()
    }

    async getByEmail(email) {
        return this.model.findOne({ email })
    }

    async updateByEmail(email, user) {
        return this.model.findOneAndUpdate(
            { email },
            { $set: user },
            {
                new: true,
                projection: {
                    password: 0,
                    role: 0
                }
            }
        );
    }

    async deleteByEmail(email) {
        return this.model.deleteOne({ email })
    }
}

const usersMongo = new UsersMongo()
export default usersMongo