import express from 'express'
import { createUser, getUserData, loginUser, storeRecentSearchedCities } from '../controllers/userControllers.js'
import { protect } from '../middleware/authMiddleware.js'
import { reupload } from '../middleware/uploadMiddleware.js'

const userRouter = express.Router() 
userRouter.post('/register',reupload.single('image'),createUser)
userRouter.post('/login', loginUser)
userRouter.get('/', protect, getUserData)
userRouter.post('/store-recent-search', protect, storeRecentSearchedCities)


export default userRouter