import { success } from "zod";
import userService from "../services/users.service.js";
class UsersController {

    async create(req, res, next) {
        try {
            const user = await userService.create(req.body);
            res.status(201).json({ success: true, data: user });
        }
        catch (error) {
            next(error);
        }
    }

    async getAll(req, res, next) {
        try {
            const users = await userService.getAll()
            res.status(200).json({ success: true, data: users })
        } catch (error) {
            next(error)
        }
    }

    async pagination(req, res, next) {
        try {
            const page = Number(req.query.page) || 1
            const limit = Number(req.query.limit) || 10
            const users = await userService.paginate(page, limit)
            res.status(200).json({ success: true, data: users })
        } catch (error) {
            next(error)
        }
    }

    async updateByEmail(req, res, next) {
        try {
            const updatedUser = await userService.updateByEmail(req.params.email, req.body);
            res.status(200).json({ success: true, data: updatedUser });
        } catch (error) {
            next(error);
        }
    }

    async getByEmail(req, res, next) {
        try {
            const user = await userService.getByEmail(req.params.email);

            res.status(200).json({ success: true, data: user });
        } catch (error) {
            next(error);
        }
    }
    async deleteByEmail(req, res, next) {
        try {
            const result = await userService.deleteByEmail(req.params.email);
            res.status(200).json({ success: true, data: result });
        } catch (error) {
            next(error);
        }
    }
}

const usersController = new UsersController()
export default usersController