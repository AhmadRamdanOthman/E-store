import React from 'react'

function ProductImgs({product}) {
  return (
    <div className="imgs_item">
        <div className="big_img">
            <img id='big_img' src={product.images[0]} alt="" />
        </div>
        <div className="small_imgs">
        {product.images.map((img,index)=>(
            <div className='img_sm' key={index} >
                <img src={img} alt="" onClick={()=> document.getElementById('big_img').src= img}/>
            </div>
        ))}
        </div>
    </div>
  )
}

export default ProductImgs
