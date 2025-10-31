import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <ul className='flex-1 text-right'>
        <li className='list-none inline-block px-5'>
            <input type="text" placeholder='Seach product' style={{width:'300px'}} className='rounded border p-2' />
        </li>
        <li className='list-none inline-block px-5'>
            <Link to={'/wishlist'}><i class="fa-solid fa-heart" style="color: #e00b0b;"></i>Wishlist <span className='bg-black p-1 rounded text-white'>0</span>
            </Link>
        </li>
        <li className='list-none inline-block px-5'>
            <Link to={'/cart'}><i class="fa-solid fa-cart-shopping"></i>Cart <span className='bg-black p-1 rounded text-white'>0</span>
            </Link>
        </li>
    
        
    </ul>
  )
}

export default Footer