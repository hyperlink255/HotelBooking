import axios from 'axios';
import { createContext } from 'react';
import {useNavigate} from 'react-router-dom'
import {toast} from 'react-hot-toast'
import { useState } from 'react';
import { useEffect } from 'react';
import { cities } from '../assets/assets';

axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;

export const AppContext = createContext(null)

export const AppProvider = ({children}) => {

    const currency = import.meta.env.VITE_CURRENCY || "$"
    const navigate = useNavigate();

    const [user,setUsers] = useState(localStorage.getItem("user") !== undefined ? JSON.parse(localStorage.getItem("user")) :  null)
    const [token,setToken] = useState(localStorage.getItem("token") || null)

    const [isOwner,setIsOwner] = useState(false)
    const [showHotelReg,setShowHotelReg] = useState(false)
    const [searchedCities, setSearchedCities] =  useState([])
    const [rooms, setRooms] =  useState([])

   
    const fetchRooms = async () => {
      try{
         const res = await axios.get('/api/rooms')
         if(res.status === 200){
            setRooms(res.data.rooms)
            console.log(res.data.rooms)
         }else{
          toast.error(res.data.message)
         }
      }catch(error){
         toast.error(error.message)
      }
    }

    const fetchUser = async ()=> {
        try{
          const res =  await axios.get('/api/user',
            {headers:{Authorization:`Bearer ${token}`}}
          )
          if(res.data.success){
            setIsOwner(res.data.role === "hotelOwner");
            setSearchedCities(res.data.recentSearchedCities)
          }else{
            setTimeout(() => {
              fetchUser()
            },5000)
          }
        }catch(error){
           toast.error(error.message)
        }
    }

    useEffect(() => {
      localStorage.setItem("token",token)
      localStorage.setItem("user",JSON.stringify(user))
      if(user){
        fetchUser()
      }
    },[user,token])

    useEffect(() => {
        fetchRooms()
    },[])

    const value = {
         currency,navigate,user,token,setToken,setUsers,isOwner,setIsOwner,axios,
         showHotelReg,setShowHotelReg,searchedCities,
         setSearchedCities,rooms,setRooms
    }
    return (
        <AppContext.Provider  value={value}>
            {children}
        </AppContext.Provider>
    )
}