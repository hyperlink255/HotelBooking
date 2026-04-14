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
import dns from 'dns'

dns.setServers(['8.8.8.8', '8.8.4.4'])

const app = express()

// ✅ CORS (FIXED)
const allowedOrigins = [
  "http://localhost:5173",
  "https://hotel-booking-5zgj.vercel.app"
]

app.use(cors({
  origin: function(origin, callback){
    if(!origin || allowedOrigins.includes(origin)){
      callback(null, true)
    } else {
      callback(new Error("Not allowed by CORS"))
    }
  },
  credentials: true
}))

app.use(morgan("dev"))

// ✅ Stripe webhook (IMPORTANT: before json)
app.post('/api/stripe', express.raw({ type: "application/json" }), stripeWebhooks)

// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/uploads', express.static('uploads'))

// ✅ DB + Cloudinary (outside listen)
connectDB()
connectCloudinary()

// Routes
app.use('/api/user', userRouter)
app.use('/api/hotels', hotelRouter)
app.use('/api/rooms', roomRouter)
app.use('/api/bookings', bookingRouter)

// Test route
app.get('/', (req, res) => {
  res.send('Hello from Express!')
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

export default app