import React,{useContext} from 'react'
import Navbar from '../../components/hotelOwner/Navbar'
import Sidebar from '../../components/hotelOwner/Sidebar'
import { Outlet } from 'react-router-dom'
import { useEffect } from 'react'
import { AppContext } from '../../context/AppContext'
const Layout = () => {
  const {isOwner,navigate} = useContext(AppContext)

  useEffect(() => {
   if(!isOwner){
      navigate('/')
   }
  },[isOwner])
  
  return (
    <div className='flex flex-col h-full'>
        <Navbar/>
        <div className='flex h-full'>
            <Sidebar/>
            <div className='flex-1 p-4 pt-10 md:px-10 h-full'>
                <Outlet/>
            </div>
        </div>
    </div>
  )
}

export default Layout