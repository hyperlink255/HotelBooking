import User from '../models/userModel.js';
import jwt from 'jsonwebtoken'

function generateToken(user){
return jwt.sign({_id:user._id}, process.env.JWT_SECRET , {expiresIn: '30d'});
}
export const createUser = async (req,res) => {
    try{
         const {username,email,password,number} = req.body;
         if(!username || !email || !req.file || !password || !number){
            return res.status(401).json({success:false,message:"Please fill all fields"})
         }
        
          const user = await User.findOne({email});
          if(user){
            return res.status(401).json({success:false,message:"User already exists"})
          }
          if(req.file && !req.file.path){
            return res.status(401).json({success:false,message:"Image upload failed"})
          }
          const newUser = new User({
            username,
            password,
            email,
            number,
            image: req.file.path 
          }) 
          await newUser.save();
          const token = generateToken(newUser)
          res.status(200).json({success:true,message:"User created successfully",token,user:newUser});
    }catch(error){
        res.status(500).json({success:false,message:error.message});
    }
}

export const loginUser = async (req,res) => {
    try{
       const {email,password} = req.body;
       if(!email || !password){
        return res.status(401).json({success:false,message:"Please fill all fields"})
       }
       const user = await User.findOne({email})
       if(!user || !(await user.comparePassword(password))){
        return res.status(401).json({success:false,message:"Invalid"})
       }
       const token = generateToken(user);
       res.status(200).json({success:true,message:"Login successful",token,user});

    }catch(error){
        res.status(500).json({success:false,message:error.message});
    }
}

export const getUserData = async (req,res) => {
    try{
     const role = req.user.role;
     const recentSearchedCities = req.user.recentSearchedCities;
     res.json({success:true,role,recentSearchedCities})
    }catch(error){
        res.json({success:false,message:error.message})
    }
}

export const storeRecentSearchedCities = async (req,res) => {
     try{
        const {recentSearchedCity} = req.body;
        const user = await req.user
        if(user.recentSearchedCities.length < 3){
         user.recentSearchedCities.push(recentSearchedCity)
        }else{
         user.recentSearchedCities.shift();
         user.recentSearchedCities.push(recentSearchedCity)
        }
        await user.save()
        res.json({success:true,message:"City added"})
     }catch(error){
        res.json({success:false,message:error.message})
     }
}