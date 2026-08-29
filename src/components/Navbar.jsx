import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { CartContext } from "../context/CartContext"
import 'remixicon/fonts/remixicon.css'

const Navbar = () => {
  const { cart } = useContext(CartContext)

  const navLinkClass = ({ isActive }) =>
    `transition-colors duration-200 ${
      isActive
        ? 'text-red-500'
        : 'text-gray-800 hover:text-red-500'
    }`

  return (
    <nav className='bg-[#f1faee] px-4 py-4 sm:px-6 lg:px-10'>
      <div className='max-w-7xl mx-auto flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center'>

       
        <h2 className='font-medium text-xl text-center sm:text-left'>
          ShopEase
        </h2>

       
        <ul className='flex flex-wrap justify-center items-center gap-4 sm:gap-5 lg:gap-7 font-medium text-sm sm:text-base'>
          <li>
            <NavLink to='/' className={navLinkClass}>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to='/product' className={navLinkClass}>
              Products
            </NavLink>
          </li>

          <li>
            <NavLink to='/collections' className={navLinkClass}>
              Collections
            </NavLink>
          </li>

          <li>
            <NavLink to='/aboutus' className={navLinkClass}>
              About Us
            </NavLink>
          </li>
        </ul>

       
        <div className='relative self-center sm:self-auto'>
          <NavLink to='/cart'>
            {({ isActive }) => (
              <div className={`text-2xl cursor-pointer transition-colors duration-200 ${
                isActive ? 'text-red-500' : 'text-gray-800'
              }`}>
                <i className='ri-shopping-cart-line'></i>

                <span className='absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex justify-center items-center'>
                  {cart.length}
                </span>
              </div>
            )}
          </NavLink>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
