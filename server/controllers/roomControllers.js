import Hotel from "../models/hotelModel.js";
import {v2 as cloudinary} from 'cloudinary'
import Room from "../models/roomModel.js";

export const createRoom = async (req,res) => {
  try{
     const {roomType,pricePerNight,amenities} = req.body;
     const hotel = await Hotel.findOne({owner:req.user._id})
     if(!hotel) return res.status(401).json({success:false,message:"No Hotel found"})
     const uploadImages = req.files.map(async (file) => {
        const response = await cloudinary.uploader.upload(file.path)
        return response.secure_url
     })
     const images = await Promise.all(uploadImages)

     await Room.create({
      hotel: hotel._id,
      roomType,
      pricePerNight: +pricePerNight,
      amenities:JSON.stringify(amenities),
      images
     })
     res.status(200).json({success:true,message:"Room created successfully"})
  }catch(error){
     res.status(500).json({success:false,message:error.message})
  }
}
export const getRooms = async (req,res) => {
  try{
     const rooms = await Room.find({isAvailable:true}).populate({
      path : 'hotel',
      populate:{
        path:'owner',
        select : 'image'
      }
     }).sort({createdAt:-1})
     res.status(200).json({success:true,rooms})
  }catch(error){
     res.status(500).json({success:false,message:error.message})
  }

}
export const getOwnerRooms = async (req,res) => {
  try{
     const hotelData = await Hotel.findOne({owner:req.user._id})
     const rooms = await Room.find({hotel:hotelData._id.toString()}).populate("hotel");
     res.status(200).json({success:true,rooms})
  }catch(error){
    res.status(500).json({success:false,message:error.message})
  }
}
export const toggleRoomAvailability = async(req,res) => {
    try{
          const {roomId} = req.body;
          const roomData = await Room.findById(roomId)
          roomData.isAvailable = !roomData.isAvailable
          await roomData.save()
          res.status(200).json({success:true,message:"Room availability Updated"})
    }catch(error){
          res.status(500).json({success:false,message:error.message})
    }
}

