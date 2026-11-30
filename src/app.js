import express from 'express'
import router from './routers/index.router.js'
import errorHanddler from './middlewares/errorHanddler.js'

const app = express()

app.use(express.json())

app.use('/api', router)

app.use(errorHanddler)

export default app