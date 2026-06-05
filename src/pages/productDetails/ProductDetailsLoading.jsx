import React from 'react'
import './productDetails.scss'

function ProductDetailsLoading() {
  return (
    <div className='product_loading'>
       <div className="container">
          <div className="imgs_item ">
              <div className='img_loading skeleton' >

              </div>
          </div>
          <div className="details_item">
              <h5 className='details_loading skeleton'></h5>
              <h5 className='details_loading skeleton'></h5>
              <h5 className='details_loading skeleton'></h5>
              <h5 className='details_loading skeleton'></h5>
              <h5 className='details_loading skeleton'></h5>
              <h5 className='details_loading skeleton'></h5>
          </div>
      </div>
    </div>
  )
}

export default ProductDetailsLoading
