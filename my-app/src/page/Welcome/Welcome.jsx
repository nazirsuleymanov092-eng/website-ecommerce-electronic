import React from 'react'
import "./Welcome.css"
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import "../../assets/Styles.css"

import { Autoplay, Pagination, Navigation } from 'swiper/modules';

import image from "../../assets/Image/pexels-karola-g-5706251.jpg"
import image1 from "../../assets/Image/pexels-pavel-danilyuk-8038351.jpg"
import image3 from "../../assets/Image/pexels-anete-lusina-4790274.jpg"
import image4 from "../../assets/Image/pexels-webber-amir-1551084-28919437.jpg"




const Welcome = () => {
    return (
        <>
            <div className="Welcome-Container">
                
                <div className="Swiper-Text">
                    
                    <div className="Swiper-Content-part">
                        <h4>Best Prices</h4>

                        <h1>Incredible Prices on All Your Favorite Items</h1>

                        <p>Get more for less on selected brands</p>

                        <button>Shop Now</button>

                    </div>

                </div>

                <Swiper
                    spaceBetween={30}
                    centeredSlides={true}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                    pagination={{
                        clickable: true,
                    }}
                    navigation={true}
                    modules={[Autoplay, Pagination, Navigation]}

                    className="mySwiper">
                    <SwiperSlide><img src={image} alt="image" /></SwiperSlide>
                    <SwiperSlide><img src={image1} alt="image1" /></SwiperSlide>
                    <SwiperSlide><img src={image3} alt="image3" /></SwiperSlide>
                    <SwiperSlide><img src={image4} alt="image4" /></SwiperSlide>
                </Swiper>

                <div className="Card-Poster-Container">

                    <div className="Card-Poster-Content">
                        <div className="Cards-All">

                            <div className="Swiper-Text-poster">
                                <div className="Swiper-ContentPoster-part">
                                    <h4>Hollidya Deals</h4>

                                    <h1>Up to 30% off</h1>

                                    <p>Selected Smartphone Brands</p>

                                    <button>Shop</button>
                                </div>
                            </div>

                        </div>

                        <div className="Cards-All-One">

                            <div className="Swiper-Text-poster">
                                <div className="Swiper-ContentPoster-part-one">
                                    <h4>Just In</h4>

                                    <h1>Take Your Sound Anywhere</h1>

                                    <p>Top Headphone Brands</p>

                                    <button>Shop</button>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Welcome