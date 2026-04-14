import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation} from "react-router-dom";
import {assets} from '../assets/assets'
import { AppContext } from "../context/AppContext";

const Navbar = () => {
    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Hotels', path: '/rooms' },
        { name: 'Experience', path: '/' },
        { name: 'About', path: '/' },
    ];
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation()
    
    const {user,navigate,token,isOwner,setToken,setUsers,setShowHotelReg} = useContext(AppContext)
    
    useEffect(() => {
        if(location.pathname !== "/"){
            setIsScrolled(true)
            return
        }else{
            setIsScrolled(false)
        }
        setIsScrolled(prev => location.pathname !== "/" ? true : prev);

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [location.pathname]);

    return (
            <nav className={`fixed top-0 left-0  w-full flex items-center justify-between px-4 md:px-16 lg:px-24 xl:px-32 transition-all duration-500 z-50 ${isScrolled ? "bg-white/80 shadow-md text-gray-700 backdrop-blur-lg py-3 md:py-4" : "py-4 md:py-6"}`}>

                {/* Logo */}
                <Link to="/">
                    <img src={assets.logo} alt="logo" className={`h-9 ${isScrolled && "invert opacity-80"}`} />
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-4 lg:gap-8">
                    {navLinks.map((link, i) => (
                        <a key={i} href={link.path} className={`group flex flex-col gap-0.5 ${isScrolled ? "text-gray-700" : "text-white"}`}>
                            {link.name}
                            <div className={`${isScrolled ? "bg-gray-700" : "bg-white"} h-0.5 w-0 group-hover:w-full transition-all duration-300`} />
                        </a>
                    ))}
                    {
                        user && 
                         <button className={`border px-4 py-1 text-sm font-light rounded-full cursor-pointer ${isScrolled ? 'text-black' : 'text-white'} transition-all`}  onClick={() =>  isOwner ? navigate('/owner') : setShowHotelReg(true)}>
                        {isOwner ?  'Dashboard' : 'List Your Hotel'}
                    </button>

                    }
                </div>

                {/* Desktop Right */}
                <div className="hidden md:flex items-center gap-4">
                    {
                        token ?
                        <>
                        <p className="text-sm text-white ">{user?.username}</p>
                        <img src={`http://localhost:5000/${user?.image}` || assets.userIcon} alt="user" className={`h-8 w-8 rounded-full ${isScrolled && 'invert'}`} />
                        <button onClick={() => {
                            setToken(null);
                            setUsers(null);
                            localStorage.removeItem("token");
                            localStorage.removeItem("user");
                            navigate("/sign-in");
                        }} className="bg-black text-white cursor-pointer px-8 py-2.5 rounded-full ml-4 transition-all duration-500">
                            Logout
                        </button>
                         </>
                          : 
                          <>
                       <img src={assets.searchIcon} alt="search" className={`${isScrolled && 'invert'} h-7 transition-all duration-500 cursor-pointer`}/>
                     <Link to="/sign-in"><button  className="bg-black text-white cursor-pointer px-8 py-2.5 rounded-full ml-4 transition-all duration-500">
                        Sign Up
                    </button>
                    </Link>
                          </>
                    }

                </div>

                {/* Mobile Menu Button */}
                <div className="flex items-center gap-3 md:hidden">
                {/* navigate to my bookings page */}
                <img onClick={() => setIsMenuOpen(!isMenuOpen)} src={assets.menuIcon} alt="" className={`${isScrolled && 'invert'} h-4 cursor-pointer`}/>
                </div>

                {/* Mobile Menu */}
                <div className={`fixed top-0 left-0 w-full h-screen bg-white text-base flex flex-col md:hidden items-center justify-center gap-6 font-medium text-gray-800 transition-all duration-500 ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
                    <button className="absolute top-4 right-4" onClick={() => setIsMenuOpen(false)}>
                     <img src={assets.closeIcon} alt="close-menu" className="h-6.5" />
                    </button>

                    {navLinks.map((link, i) => (
                        <a key={i} href={link.path} onClick={() => setIsMenuOpen(false)}>
                            {link.name}
                        </a>
                    ))}

                   {user && <button className="border px-4 py-1 text-sm font-light rounded-full cursor-pointer transition-all" onClick={() =>  isOwner ? navigate('/owner') : setShowHotelReg(true)}>
                    {isOwner ?  'Dashboard' : 'List Your Hotel'}
                    </button>}

                    <div className="md:flex items-center justify-center ">
                    {
                        token ?
                        <>
                        <p className="text-sm text-black text-center mb-2">{user?.username}</p>
                        <img src={`http://localhost:5000/${user?.image}` || assets.userIcon} alt="user" className={`h-8 w-8 m-auto mb-2 rounded-full ${isScrolled && 'invert'}`} />
                        <button onClick={() => {
                            setToken(null);
                            setUsers(null);
                            localStorage.removeItem("token");
                            localStorage.removeItem("user");
                            navigate("/sign-in");
                        }} className="bg-black text-white cursor-pointer px-8 py-2.5 rounded-full ml-4 transition-all duration-500">
                            Logout
                        </button>
                         </>
                          : 
                          <>
                       <img src={assets.searchIcon} alt="search" className={`${isScrolled && 'invert'} h-7 transition-all m-auto duration-500 cursor-pointer`}/>
                     <Link to="/sign-in"><button  className="bg-black text-white cursor-pointer px-8 py-2.5 rounded-full ml-4 transition-all duration-500">
                        Sign Up
                    </button>
                    </Link>
                          </>
                    }

                </div>

                </div>
            </nav>
        
    );
}

export default Navbar