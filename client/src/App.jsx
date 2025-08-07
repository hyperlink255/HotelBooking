import React, { useContext } from 'react'
import Navbar from './components/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Footer from './components/Footer'
import AllRooms from './pages/AllRooms'
import RoomDetails from './pages/RoomDetails'
import MyBookings from './pages/MyBookings'
import HotelReg from './components/HotelReg'
import Layout from './pages/hotelOwner/Layout'
import Dashboard from './pages/hotelOwner/Dashboard'
import AddRooms from './pages/hotelOwner/AddRooms'
import ListRooms from './pages/hotelOwner/ListRooms'
import {Toaster} from 'react-hot-toast'
import SignIn from './pages/SignIn'
import Loader from './components/Loader'
import { AppContext } from './context/AppContext'
const App = () => {
    const isOwnerPath = useLocation().pathname.includes("owner")
    const {showHotelReg} = useContext(AppContext)
  return (
    <div>
      <Toaster/>
      {!isOwnerPath &&  <Navbar/> }
      {showHotelReg &&  <HotelReg/>}
      <div className='min-h-[70vh]'>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/rooms" element={<AllRooms/>} />
          <Route path="/rooms/:id" element={<RoomDetails/>} />
          <Route path="/my-bookings" element={<MyBookings/>} />
          <Route path="/sign-in" element={<SignIn/>} />
          <Route path='/loader/:nextUrl' element={<Loader/>} />
          <Route path='/owner' element={<Layout/>}>
           <Route index element={<Dashboard/>}/>
           <Route path="add-room" element={<AddRooms/>}/>
           <Route path="list-room" element={<ListRooms/>}/>
          </Route>
        </Routes>
      </div>
      <Footer/>
    </div>
  )
}

export default App