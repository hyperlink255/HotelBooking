import transporter from "../config/nodemailer.js";
import Booking from "../models/bookingModel.js"
import Hotel from "../models/hotelModel.js";
import Room from "../models/roomModel.js";
import stripe from "stripe";


const checkRoomAvailability = async ({ checkInDate, checkOutDate, room }) => {
    try {
        const checkIn = new Date(checkInDate);
        const checkOut = new Date(checkOutDate);

        const bookings = await Booking.find({
            room,
            checkInDate: { $lt: checkOut },
            checkOutDate: { $gt: checkIn }
        });

        return bookings.length === 0;
    } catch (error) {
        console.error(error);
        return false;
    }
};

export const  checkAvailabilityAPI = async (req,res) => {
    try{
         const {room,checkInDate,checkOutDate} = req.body;
         const isAvailable = await checkRoomAvailability({checkInDate,checkOutDate,room})
         res.status(200).json({success:true,isAvailable })
    }catch(error){
        res.status(500).json({success:false,message:error.message})
    }
}

export const createBooking = async (req, res) => {
    try {
        const { checkInDate, checkOutDate, room, guests } = req.body;

        if (!req.user) {
            return res.status(401).json({ message: "User not authenticated" });
        }

        const isAvailable = await checkRoomAvailability({
            checkInDate,
            checkOutDate,
            room
        });
        console.log(isAvailable);
        

        if (!isAvailable) {
            return res.status(400).json({
                success: false,
                message: "Room is not available"
            });
        }

        const roomData = await Room.findById(room).populate("hotel");

        if (!roomData) {
            return res.status(404).json({ message: "Room not found" });
        }

        const checkIn = new Date(checkInDate);
        const checkOut = new Date(checkOutDate);

        const nights = Math.ceil((checkOut - checkIn) / (1000 * 3600 * 24));

        const booking = await Booking.create({
            user: req.user._id,
            room,
            hotel: roomData.hotel._id,
            guests,
            checkInDate,
            checkOutDate,
            totalPrice: roomData.pricePerNight * nights
        });

        res.status(200).json({
            success: true,
            message: "Booking created successfully",
            booking
        });

    } catch (error) {
        console.error(error); T
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const getUserBookings = async (req,res) => {
    try{
       const user = req.user._id;
       const bookings = await Booking.find({user}).populate("room hotel").sort({createdAt: -1})
       res.status(200).json({success:true,bookings})
    }catch(error){
        res.status(500).json({success:false,message:"Failed to fetch bookings"})
    }
}

export const getHotelBooking = async (req,res) => {
    try{
        
        const hotel = await Hotel.findOne({owner:req.user._id});
        if(!hotel){
            return res.status(401).json({success:false,message:"No Hotel found"})
        }
        const bookings = await Booking.find({hotel:hotel._id}).populate("room hotel user").sort({createdAt: - 1})
        const totalBookings = bookings.length;
        const totalRevenue = bookings.reduce((acc,booking) => acc + booking.totalPrice,0)
        res.status(200).json({success:true,dashboardData:{totalBookings,totalRevenue,bookings}})
    }catch(error){
        res.status(500).json({success:false,message:"Failed to fetch bookings"})
    }
}
export const stripePayment = async (req,res) => {
    try{
         const {bookingId} = req.body;
         const booking = await Booking.findById(bookingId);
         const roomData = await Room.findById(booking.room).populate('hotel')
         const totalPrice = booking.totalPrice;
         const {origin} = req.headers;
         const stripeInstance = new stripe(process.env.STRIPE_SECRET_KEY);

         const line_items = [
            {
                price_data : {
                    currency : "usd",
                    product_data : {
                        name : roomData.hotel.name,
                    },
                    unit_amount:totalPrice * 100, // Convert to cents
                },
                quantity: 1,
            }
         ]
         const session = await stripeInstance.checkout.sessions.create({
            line_items,
            mode:'payment',
            success_url : `${origin}/loader/my-bookings`,
            cancel_url: `${origin}/my-bookings`,
            metadata : {
                bookingId,
            }
         })
         res.status(200).json({success:true,url:session.url})

    }catch(error){
        res.status(500).json({success:false,message:"Payment Failed"})

    }
}