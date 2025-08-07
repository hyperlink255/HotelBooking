import React, { useContext, useState } from 'react'
import axios from 'axios'
import IMG from '../assets/register.png'
import { AppContext } from '../context/AppContext';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;

const SignIn = () => {
  const [currentState, setCurrentState] = useState('Login')
  const { setUsers, setToken } = useContext(AppContext)
  const navigate = useNavigate()

  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
    number: "",
    image: null,
  })

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      setUser({ ...user, [name]: files[0] })
    } else {
      setUser({ ...user, [name]: value })
    }
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    const formData = new FormData()
    formData.append("username", user.username)
    formData.append("email", user.email)
    formData.append("number", user.number)
    formData.append("password", user.password)
    formData.append("image", user.image)

    try {
      if (currentState === "Sign Up") {
        const res = await axios.post('/api/user/register', formData)
        if (res.status === 200) {
          setUsers(res.data.user)
          setToken(res.data.token)
          toast.success(res.data.message)
        } 
      } else {
        const res = await axios.post('/api/user/login', {
          email: user.email,
          password: user.password
        })
        if (res.status === 200) {
          setUsers(res.data.user)
          setToken(res.data.token)
          toast.success(res.data.message)
          navigate("/")
        }
      }
    } catch (error) {
      toast.error(error.message)
    }

  }
  return (
    <div className='w-full h-screen flex items-center justify-center px-6 md:px-0'>
      <div className='md:w-1/2 w-full'>
        <div className='bg-white shadow-[0_2px_3px_rgba(0,0,0,.2)] border border-[#fcfcfc] p-5 rounded-[5px]'>

          <div className='flex'>
            <div className='w-[33.333333%] md:flex hidden'>
              <img src={IMG} alt='' className='w-full object-contain' />
            </div>
            <div className='md:w-[66.99999%] w-full'>
              <form className='' onSubmit={onSubmitHandler} onClick={(e) => e.stopPropagation()}>
                {/* Show only in Sign Up */}
                {currentState === "Sign Up" && (
                  <>
                    <div className='mb-3'>
                      <input
                        name="username"
                        value={user.username}
                        onChange={handleChange}
                        type='text'
                        placeholder='Enter Name'
                        className='w-full outline-none px-2 py-2 border border-gray-500 rounded text-black text-sm'
                      />
                    </div>

                    <div className='mb-3'>
                      <input
                        value={user.number}
                        onChange={handleChange}
                        type='number'
                        name="number"
                        placeholder='Enter Number'
                        className='w-full outline-none px-2 py-2 border border-gray-500 rounded text-black text-sm'
                      />
                    </div>

                  </>
                )}

                {/* Common Fields for both Login and Sign Up */}
                <div className='mb-3'>
                  <input
                    value={user.email}
                    name='email'
                    onChange={handleChange}
                    type='email'
                    placeholder='Enter Email'
                    className='w-full outline-none px-2 py-2 border border-gray-500 rounded text-black text-sm'
                  />
                </div>

                <div className='mb-3'>
                  <input
                    type='password'
                    onChange={handleChange}
                    value={user.password}
                    name="password"
                    placeholder='Enter Password'
                    className='w-full outline-none px-2 py-2 border border-gray-500 rounded text-black text-sm'
                  />
                </div>
                  {currentState === "Sign Up" && (
                    <div className='mb-3'>
                      <div className='flex items-center gap-2'>
                        <div className='w-1/2'>
                          {user.image && (
                            <img
                              src={URL.createObjectURL(user.image)}
                              alt='logo'
                              className='w-[80px] rounded-full h-[80px]'
                            />
                          )}
                        </div>
                        <label
                          className='text-center px-[0.75rem] py-[0.375rem] text-[15px] leading-6 overflow-hidden bg-[#0066ff46] text-[#393939] font-semibold rounded-lg truncate cursor-pointer justify-center relative'
                        >
                          File Upload
                          <input
                            name='image'
                            onChange={handleChange}
                            accept='.jpg, .png'
                            type='file'
                            className='absolute left-0 top-0 w-full h-full opacity-0 cursor-pointer'
                          />
                        </label>
                      </div>
                    </div>
                  )}
                <div className='w-full flex justify-between text-sm mt-[-8px]'>
                  <p className='cursor-pointer'>Forgot your password?</p>
                  {currentState === "Login" ? (
                    <p onClick={() => setCurrentState("Sign Up")} className='cursor-pointer'>Create account</p>
                  ) : (
                    <p onClick={() => setCurrentState("Login")} className='cursor-pointer'>Login Here</p>
                  )}
                </div>

                <button className='bg-black text-white font-light px-8 w-full py-2 mt-4 cursor-pointer'>
                  {currentState === "Login" ? "Sign In" : "Sign Up"}
                </button>
              </form>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignIn