import { Schema, model } from 'mongoose'
import { USER_ROLES } from '../../utils/users.constants.js'
import mongoosePaginate from 'mongoose-paginate-v2'

const userSchema = new Schema({
    first_name: { type: String, required: true },
    last_name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: [USER_ROLES.USER, USER_ROLES.ADMIN], default: USER_ROLES.USER }
})

userSchema.plugin(mongoosePaginate)

const userModel = model('users', userSchema)

export default userModel