import app from './app.js'
import env from './config/variablesEnv.js'

import connectDB from './config/configDB.js'

const server = app

server.listen(Number(env.PORT), async () => {
    await connectDB();
    console.log(`Server levantado en puerto 8080. http://localhost:8080`)
})