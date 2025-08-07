 import express from "express"
 import "dotenv/config"
 import cors from "cors"
 import morgan from 'morgan'
 import connectDB from "./config/db.js"
import userRouter from "./routes/userRoutes.js"
import hotelRouter from "./routes/hotelRoutes.js"
import connectCloudinary from "./config/cloudinary.js"
import roomRouter from "./routes/roomRoutes.js"
import bookingRouter from "./routes/bookingRoutes.js"
import { stripeWebhooks } from "./controllers/stripeWebhooks.js"


 
 const app = express()
 app.use(cors())
 app.use(morgan("dev"))
 app.use('/uploads',express.static('uploads'))
 app.use(express.urlencoded({extended:true}))

 app.use(express.json())
 app.post('/api/stripe', express.raw({type:"application/json"}),stripeWebhooks)
 // end Pointes
 app.use('/api/user', userRouter)
 app.use('/api/hotels', hotelRouter)
 app.use('/api/rooms', roomRouter)
 app.use('/api/bookings', bookingRouter)



 
 app.get('/', (req, res) => {
  res.send('Hello from Express on Vercel!');
});


 const PORT = process.env.PORT || 3000

 app.listen(PORT, () => {
    connectDB()
    connectCloudinary()
    console.log(`Server running is port ${PORT}`)
 })