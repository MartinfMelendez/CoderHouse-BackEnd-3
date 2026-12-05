import z from "zod";

export const productSchema = z.object({
    name: z.string().min(3, { message: "El nombre es requerido" }),
    price: z.number().min(0, { message: "El precio debe ser un número positivo" }),
    category: z.string().min(3, { message: "La categoría es requerida" }),
    status: z.enum(["AVAILABLE", "OUT_OF_STOCK", "DISCONTINUED"]).optional()
})