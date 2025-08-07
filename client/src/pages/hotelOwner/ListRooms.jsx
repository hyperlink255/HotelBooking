import React, { useEffect, useState, useContext} from 'react'
import Title from '../../components/Title'
import { AppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const ListRooms = () => {
    const [rooms,setRooms] = useState([])
    const {axios,token,user,currency} = useContext(AppContext)

    const fetchRooms = async () => {
      try{
        const res = await axios.get('/api/rooms/owner',
          {
            headers : {
            Authorization: `Bearer ${token}`,
            }
          }
        )
        if(res.status === 200) {
            setRooms(res.data.rooms)
        }else{
          toast.error(res.data.message)
        }
      }catch(error){
       toast.error(error.message)
      }
    }

    const toggleAvailability = async (roomId) => {
      const res = await axios.post('/api/rooms/toggle-availability',{roomId},
           {
            headers : {
            Authorization: `Bearer ${token}`,
            }
          }
      )
      if(res.status === 200){
        toast.success(res.data.message)
        fetchRooms()
      }else{
        toast.error(res.data.message)
      }
    }
    useEffect(() => {
      if(user){
        fetchRooms()
      }
    },[user])

  return (
    <div>
        <Title align="left" font="outfit" title="Room Listings" subTitle="View, edit, or manage all listed rooms.Keep the information up-to-date to provide the best experience for users."/>
        <p className='text-gray-500 mt-8 mb-2'>All Rooms</p>
            <div className='w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-y-scroll'>
            <table className='w-full'>
                <thead className='bg-gray-50'>
                    <tr>
                        <th className='py-3 px-4 text-gray-800 font-medium'>Name</th>
                        <th className='py-3 px-4 text-gray-800 font-medium max-sm:hidden'>Facility</th>
                        <th className='py-3 px-4 text-gray-800 font-medium'>Price / night</th>
                        <th className='py-3 px-4 text-gray-800 font-medium text-center'>Actions</th>

                    </tr>
                </thead>
                <tbody className='text-sm'>
                 {
                    rooms.map((item,index) => (
          
                     <tr key={index}>
                       <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>
                        {item.roomType}
                       </td>
                      <td className='py-3 px-4 text-gray-700 border-t border-gray-300 max-sm:hidden'>
                        {item.amenities.map((amenity, i) => (
                          <span key={i} className='inline-block px-2 py-1 bg-gray-100 rounded-full text-xs mr-1'>
                            {JSON.parse(amenity)}
                          </span>
                        ))}
                        
                       </td>
                         <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>
                        {currency} {item.pricePerNight}
                       </td>
                        <td className='py-3 px-4  border-t border-gray-300 text-sm text-red-500 text-center'>
                        <label onChange={() => toggleAvailability(item._id)} className='relative inline-flex items-center cursor-pointer text-gray-900 gap-3'>
                            <input type="checkbox" className='sr-only peer' checked={item.isAvailable}/>
                            <div className='w-12 h-7 bg-slate-300 rounded-full peer peer-checked:bg-blue-600 transition-colors duration-200'></div>
                            <span className='dot absolute left-1 top-1 w-5 h-5 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-5'></span>
                            
                        </label>
                       </td>

                     </tr>
                    ))
                 }
                </tbody>
              
           </table>
           </div>
    </div>
  )
}

export default ListRooms