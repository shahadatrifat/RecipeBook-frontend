import { Link, NavLink } from 'react-router'
import ThemeToggle from './ThemeToggle'
import MobileDropdown from './MobileDropdown'
import { use } from 'react'
import { AuthContext } from '../context/AuthContext'
import { IoLogOutOutline } from "react-icons/io5";




const Navbar = () => {
const {userInfo} = use(AuthContext);
const { isAuthenticated,user,handleLogout } = userInfo;
const {photoURL} = user || {};
// console.log(photoURL);
// console.log("User is authenticated:", isAuthenticated, "Login function:", loginUser);

    const navLinks = (
        <>
            <NavLink
                to="/"
                className={({ isActive }) =>
                    isActive
                        ? "text-orange-600 border-b-2 border-orange-600 "
                        : " font-semibold text-sm hover:text-orange-600 transition"
                }
            >
                Home
            </NavLink>
            <NavLink
                to="/all-recipes"
                className={({ isActive }) =>
                    isActive
                        ? "text-orange-600 border-b-2 border-orange-600 "
                        : " font-semibold text-sm hover:text-orange-600 transition"
                }
            >
                All Recipes
            </NavLink>
            <NavLink
                to="/add-recipe"
                className={({ isActive }) =>
                    isActive
                        ? "text-orange-600 border-b-2 border-orange-600 "
                        : " font-semibold text-sm hover:text-orange-600 transition"
                }
            >
                Add Recipe
            </NavLink>
            <NavLink
                to="/my-recipes"
                className={({ isActive }) =>
                    isActive
                        ? "text-orange-600 border-b-2 border-orange-600   "
                        : " font-semibold text-sm hover:text-orange-600 transition"
                }
            >
                My Recipes
            </NavLink>
            <NavLink
                to="/about"
                className={({ isActive }) =>
                    isActive
                        ? "text-orange-600 border-b-2 border-orange-600 "
                        : "  font-semibold text-sm hover:text-orange-600 transition"
                }
            >
                About
            </NavLink>
        </>
    )

    return (
        <div className="sticky top-0 z-9999 bg-white/10 backdrop-blur  shadow-md">
            <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                  {/* Mobile Dropdown */}
                <div className="md:hidden flex items-center">
                    <MobileDropdown navLinks={navLinks} />
                </div>
                {/* Logo */}
                <Link to="/" className="text-2xl font-bold text-orange-600">RecipeBook</Link>

                {/* Links for md+ screens */}
                <div className="hidden md:flex gap-6 items-center">
                    {navLinks}
                </div>

              

                {/* Right Side */}
                 {isAuthenticated ? (
                    <div className="flex gap-4 items-center">
                        <ThemeToggle />
                        <div className="avatar">
                            <div className="w-10 rounded-full  border-rounded-full  border-orange-500 border-2">
                                <Link to="/profile"><img className='p-1 object-cover  ' src={photoURL} alt="User Avatar" /></Link>
                            </div>
                        </div>
                        <button onClick={handleLogout} className="px-4 py-2 rounded border border-orange-500 text-orange-500 bg-transparent 
                        hover:text-white hover:bg-orange-500 
                         hover:shadow-orange-500/70 transition duration-300  tooltip tooltip-bottom
                         " data-tip="Logout"><IoLogOutOutline className='bg-transparent' size={22} /></button>
                    </div>
                ) : (
                    <>
                    <div className='flex justify-center items-center gap-4'><ThemeToggle />
                        <Link to="/login" className="">
                        <button className="px-6 py-2 rounded border border-orange-500 text-orange-500 bg-transparent 
                        hover:text-white hover:bg-orange-500 
                        shadow-md hover:shadow-orange-500/70 transition duration-300 
                        ease-in-out animate-pulse hover:animate-none">
                        Login
                    </button></Link>
                        <Link to="/signup" className=""><button className="px-6 py-2 rounded bg-orange-500 text-white font-semibold
                        hover:bg-orange-600 hover:shadow-lg     shadow-orange-400/40
                        hover:transition-all duration-700 ease-in-out transform
                        hover:-translate- hover:scale-105">
                    SignUp
                    </button>
</Link></div>
                    </>
                )}
            </div>
        </div>
    )
}

export default Navbar
