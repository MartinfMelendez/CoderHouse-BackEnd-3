import dotevn from 'dotenv'
dotevn.config()

const variablesRequeridas = ["PORT", "NODE_ENV", "MONGO_URI"]

for (let variable of variablesRequeridas) {
    if (!process.env[variable]) {
        throw new Error(`la variable ${variable} es obligatoria`)
    }
}

export default {
    PORT: process.env.PORT,
    MONGO_URL: process.env.MONGO_URI,
    NODE_ENV: process.env.NODE_ENV
}