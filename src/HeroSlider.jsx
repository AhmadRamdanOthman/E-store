
import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import banner1 from "./img/banner_Hero1.jpg"
import banner2 from "./img/banner_Hero2.jpg"
import banner3 from "./img/banner_Hero3.jpg"
import './HeroSlider.scss'


// import required modules
import { Autoplay, Pagination } from 'swiper/modules';

function HeroSlider() {
  return (
    <div className='Hero'>
        <div className="container">
            <Swiper
               
                spaceBetween={30}
                centeredSlides={true}
                loop={true}
                autoplay={{
                delay: 2500,
                disableOnInteraction: false,
                }}
                pagination={{
                clickable: true,
                }}
                
                modules={[Autoplay, Pagination]}
                className="mySwiper"
            >
                <SwiperSlide>
                    <div className="content">
                        <h4>introducing the new</h4>
                        <h3>Microsoft Xbox <br/>  360 Controller</h3>
                        <p>Windows Xp/10/7/8 Ps3, Tv Box</p>
                        <Link to='/' className= "btn">Shop Now</Link>
                    </div>
                    <img src={banner1} alt="" />
                </SwiperSlide>
                <SwiperSlide>
                    <div className="content">
                        <h4>introducing the new</h4>
                        <h3>Microsoft Xbox <br/>  360 Controller</h3>
                        <p>Windows Xp/10/7/8 Ps3, Tv Box</p>
                        <Link to='/' className= "btn">Shop Now</Link>
                    </div>
                    <img src={banner2} alt="" />
                </SwiperSlide>
                <SwiperSlide>
                    <div className="content">
                        <h4>introducing the new</h4>
                        <h3>Microsoft Xbox <br/>  360 Controller</h3>
                        <p>Windows Xp/10/7/8 Ps3, Tv Box</p>
                        <Link to='/' className= "btn">Shop Now</Link>
                    </div>
                    <img src={banner3} alt="" />
                </SwiperSlide>
            </Swiper>
        </div>
    </div>
  )
}

export default HeroSlider 

