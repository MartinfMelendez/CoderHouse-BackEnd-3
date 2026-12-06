import usersModel from '../models/users.model.js'

class UsersMongo {
    constructor() {
        this.model = usersModel
    }
    async create(user) {
        return this.model.create(user)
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