import React,{useContext} from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../../assets/assets'
// import { UserButton } from '@clerk/clerk-react'
import { AppContext } from '../../context/AppContext'
const Navbar = () => {
  const {user} = useContext(AppContext)
  return (
    <div className='flex items-center justify-between px-4 md:px-8 border-b border-gray-300 py-3 bg-white transition-all duration-300'>
    <Link to="/">
    <img src={assets.logo} alt="logo" className='h-9 invert opacity-80' />
    </Link>
     <div className='flex items-center gap-4'>
     <p className='text-black'>{user?.username}</p>
     <img src={`http://localhost:5000/${user?.image}`} alt={user?.name} className='h-9 w-9 rounded-full' />
     </div>
    </div>
  )
}

export default Navbar