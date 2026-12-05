import z from "zod";
import { USER_ROLES } from "../utils/users.constants.js";

export const userSchema = z.object({
    first_name: z.string().min(1, { message: "El nombre es requerido" }),
    last_name: z.string().min(1, { message: "El apellido es requerido" }),
    email: z.string().email({ message: "Dirección de correo electrónico inválida" }),
    password: z.string().min(6, { message: "La contraseña debe tener al menos 6 caracteres" })
});


export const userUpdateSchema = z.object({
    first_name: z.string().min(1, { message: "El nombre es requerido" }).optional(),
    last_name: z.string().min(1, { message: "El apellido es requerido" }).optional(),
    email: z.string().email({ message: "Dirección de correo electrónico inválida" }).optional(),
    password: z.string().min(6, { message: "La contraseña debe tener al menos 6 caracteres" }).optional(),
    role: z.enum([USER_ROLES.USER, USER_ROLES.ADMIN]).optional()
});