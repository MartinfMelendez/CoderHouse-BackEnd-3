import usersModel from '../models/users.model.js'

class UsersMongo {
    constructor() {
        this.model = usersModel
    }
    getAll = async () => {
        return await this.model.find()
    }
}

const usersMongo = new UsersMongo()
export default usersMongo