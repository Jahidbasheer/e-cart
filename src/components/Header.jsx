import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { searchProduct } from '../redux/slices/productSlice'

const Header = ({insideHome}) => {

  const dispatch=useDispatch()

  const userWishlist=useSelector(state=>state.wishlistReducer)
  const userCart=useSelector(state=>state.cartReducer)
  return (
    <div>
        <nav className='flex justify-between bg-green-900 px-4'>
            <div><Link to={'/'}><img src="https://www.zilliondesigns.com/images/portfolio/ecommerce/image3.png" alt="" style={{width:100 }}/></Link></div>
                <div className='flex justify-between items-center py-3'>
                    <div>{insideHome&&<input onChange={e=>dispatch(searchProduct(e.target.value.toLowerCase()))} id='input'  type="text" placeholder='search products here' className='border-white rounded bg-white'/>}</div>
                    <div>
                        <Link to={'/wishlist'}>Wishlist <span className='bg-black p-1 rounded text-white'>{userWishlist?.length}</span></Link>
                        <Link to={'/cart'}>Cart <span className='bg-black p-1 rounded text-white'>{userCart?.length}</span></Link>
                    </div>
                </div>
        </nav>
    </div>
  )
}

export default Header

