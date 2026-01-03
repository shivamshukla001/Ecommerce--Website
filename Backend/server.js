import path from 'path'

import express from 'express'
import dotenv from 'dotenv'
dotenv.config()
import connectDb from './config/db.js'
import cors from 'cors'
import ProductRout from './routes/product.route.js'
import UserRoute from './routes/user.route.js'
import OrderRoute from './routes/order.route.js'
import { notFound, errorHandler } from './middleware/errorMiddleware.js'
import cookieParser from 'cookie-parser'
import uploadRoute from './routes/upload.route.js'
import Order from './models/order.model.js'
connectDb();
const app = express()

app.use(express.urlencoded({ extended: true }))

const port = process.env.PORT || 4000
app.use(cors(
    {
        origin: 'http://localhost:5173',
        credentials: true,  // ← CRITICAL: Allows cookies
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        allowedHeaders: ['Content-Type', 'Authorization']
    }
))
app.use(cookieParser())

app.use(express.json())

app.get('/', (req, res) => {
    res.send("Server is running")
})

app.use('/api/products', ProductRout)
app.use('/api/users', UserRoute)
app.use('/api/orders', OrderRoute)
app.use('/api/upload', uploadRoute)
app.get('/api/config/paypal', (req, res) => {
    res.send({clientId:process.env.PAYPAL_CLIENT_ID})
})

const __dirname = path.resolve()
app.use('/uploads', express.static(path.join(__dirname, '/uploads')))

app.use(notFound)
app.use(errorHandler)

app.listen(port, () => console.log(`server is listing at port ${port}`))
