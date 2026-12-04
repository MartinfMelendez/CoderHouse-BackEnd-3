import userService from "../services/users.service.js";

class UsersController {
    getAll = async (req, res) => {
        try {
            const users = await userService.getAll()
            res.status(200).json({ success: true, data: users })
        } catch (error) {
            res.status(500).json({ success: false, error: 'Error al obtener los usuarios' })
        }
    }
}

const usersController = new UsersController()
export default usersController