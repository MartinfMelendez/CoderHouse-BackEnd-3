import z from "zod";

export const userSchema = z.object({
    first_name: z.string().min(1, { message: "El nombre es requerido" }),
    last_name: z.string().min(1, { message: "El apellido es requerido" }),
    email: z.string().email({ message: "Dirección de correo electrónico inválida" }),
    password: z.string().min(6, { message: "La contraseña debe tener al menos 6 caracteres" })
});