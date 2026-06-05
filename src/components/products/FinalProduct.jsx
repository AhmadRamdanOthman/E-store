
import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import CardProduct from './CardProduct'


// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/free-mode';

// import required modules
import { Autoplay, Pagination, Navigation, FreeMode } from 'swiper/modules';

export default function FinalProduct({title,data}) {

  return (
    <div className='container'>
        <div className='product_slide'>
            <div className='top_slide'>
                <h2>{title}</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias, voluptates? </p>
            </div>
        </div>
      <Swiper
        freeMode={true}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 0,
          },
          768: {
            slidesPerView: 3,
            spaceBetween: 40,
          },
          1024: {
            slidesPerView: 4,
            spaceBetween: 10,
          },
          1280: {
            slidesPerView: 5,
            spaceBetween: 10,
          },
        }}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
      
        navigation={true}
        modules={[Autoplay, Navigation]}
        className="mySwiper"
      >
        {data.map((item,index)=>{
          return <SwiperSlide key={index} ><CardProduct data={item}/></SwiperSlide>
          })}
      </Swiper>
    </div>
  );
}

