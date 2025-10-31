import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../redux/slices/productSlice'
import { all } from 'axios'

const Home = () => {

  const dispatch = useDispatch()
  const { allproducts, loading, errorMsg } = useSelector(state => state.productReducer)
  console.log(allproducts, loading, errorMsg);


  // pagination
  const [currentPage, setCurrentPage] = useState(1)
  const productsPerPage = 8
  const totalPages = Math.ceil(allproducts?.length / productsPerPage)
  const currentPageLastIndex = currentPage * productsPerPage
  const currentPageFirstIndex = currentPageLastIndex - productsPerPage
  const visibleProducts = allproducts?.slice(currentPageFirstIndex, currentPageLastIndex)

  const navigateNext = () => {
    if (currentPage != totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }

  const navigateBack = () => {
    if (currentPage != 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  useEffect(() => {
    dispatch(fetchProducts())
  }, [])
  return (
    <>

      <Header insideHome={true} />
      <div style={{ paddingTop: '100px' }} className='container px-4 mx-auto'>
        {loading ?
          <div className='flex justify-center items-center my-5 text-lg'>
            <img width={'80px'} height={'80px'} src="https://upload.wikimedia.org/wikipedia/commons/c/c7/Loading_2.gif?20170503175831" alt="" />
            Loading....
          </div>
          :
          <div className='grid grid-cols-4 gap-4'>
            {allproducts?.length > 0 ?
              visibleProducts?.map(products => (
                <div className='rounded border p-2 shadow'>
                  <img width={'100%'} height={"200px"} src={products?.thumbnail} alt="" />
                  <div className='text-center'>
                    <h3 className='text-xl font-bold'>{products?.title}</h3>
                    <Link to={`/${products?.id}/view`} className='bg-blue-400 rounded p-1 mt-3 text-white inline-block'> View More..</Link>
                  </div>
                </div>
              ))
              :
              <div className='flex justify-center items-center font-bold text-red-600 text-lg my-5'>
                Products Not Found
              </div>
            }
          </div>}
        {/* pagination */}
        <div className='text-2xl text-center font-bold mt-20 '>
          <span onClick={navigateBack} className='cursor-pointer'><i className='fa-solid fa-backward me-5'></i></span>
          <span>{currentPage} of {totalPages}</span>
          <span onClick={navigateNext} className='cursor-pointer'><i className='fa-solid fa-forward me-5'></i></span>

        </div>
      </div>
    </>


  )
}

export default Home