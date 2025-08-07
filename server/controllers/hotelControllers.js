import Hotel from '../models/hotelModel.js'
import User from '../models/userModel.js'

export const registerHotel = async (req,res) => {
    try{

        const {name,address,contact,city} = req.body;
        const owner = req.user._id
    
        const hotel = await Hotel.findOne({owner})

        if(hotel){
            return res.json({success:false,message:"Hotel Already Registered"})
        }
        await Hotel.create({name,address,contact,city,owner});
        await User.findByIdAndUpdate(owner,{role:"hotelOwner"});
        console.log("Hotel Registered Successfully");
        res.status(200).json({success:true,message:"Hotel Registered Successfully"})
    }catch(error){
        res.status(500).json({success:false,message:error.message})
    }
}
