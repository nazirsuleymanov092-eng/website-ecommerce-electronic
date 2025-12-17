import React from 'react'
import "./Category.css"
import catimg from "../../assets/Image/toppng.com-samsung-laptop-png-3000x2000.png"
import catimg1 from "../../assets/Image/modern-phone-mockup.jpg"
import catimg2 from "../../assets/Image/ccccccccccccdron.webp"
import catimg3 from "../../assets/Image/sale-tags-overlapping_78370.avif"
import catimg4 from "../../assets/Image/00GNJ3-3-tablet.webp"
import catimg5 from "../../assets/Image/71-716432_top-seller-best-seller-icon-png.png"
import catimg6 from "../../assets/Image/png-clipart-led-backlit-lcd-panasonic-smart-tv-high-purple-television.png"
import catimg7 from "../../assets/Image/pngtree-high-detail-smartwatch.png"
import catimg8 from "../../assets/Image/bd70891d8a58a6b34b1c257b4830ea07.png"
import catimg9 from "../../assets/Image/Koss-The-Plug-Wireless-Bluetooth-Headphones_1_2000x.webp"
import catimg10 from "../../assets/Image/pexels-karola-g-6958766.jpg"




const Category = () => {
    return (
        <>
            <div className="Category-container">
                <div className="Category-main">

                    <div className="category-text">
                        <h1>Shop by Category</h1>
                    </div>

                    <div className="category-tags">
                        <div className="cat-tag-one">

                            <div className="CatCards">
                                <img src={catimg} alt="catimg" />
                                <button>Computers</button>
                            </div>

                            <div className="CatCards">
                                <img src={catimg1} alt="catimg1" />
                                <button>Mobile</button>
                            </div>

                            <div className="CatCards">
                                <img src={catimg2} alt="catimg2" />
                                <button>Drones & Cameras</button>
                            </div>

                            <div className="CatCards">
                                <img src={catimg3} alt="catimg3" />
                                <button>Sale</button>
                            </div>

                            <div className="CatCards">
                                <img src={catimg4} alt="catimg4" />
                                <button>Tablets</button>
                            </div>
                        </div>

                        <div className="cat-tag-two">

                            <div className="CatCards-two">
                                <img src={catimg5} alt="catimg5" />
                                <button>Best Sellers</button>
                            </div>

                            <div className="CatCards-two">
                                <img src={catimg6} alt="catimg6" />
                                <button>TV & Home Cinema</button>
                            </div>

                            <div className="CatCards-two">
                                <img src={catimg7} alt="catimg7" />
                                <button>Wearable Tech</button>
                            </div>

                            <div className="CatCards-two">
                                <img src={catimg8} alt="catimg8" />
                                <button>Speakers</button>
                            </div>

                            <div className="CatCards-two">
                                <img src={catimg9} alt="catimg9" />
                                <button>Headphones</button>
                            </div>

                        </div>
                    </div>

                </div>


                <div className="Category-poster-image">

                    <div className="Category-image">
                        <img src={catimg10} alt="catimg10" />


                        <div className="Category-Best-price">
                            <h1>Best Price</h1>
                        </div>

                        <div className="hero-right">
                            <h3>Save up to</h3>
                            <h1>$150</h1>
                            <p className="subtitle">on selected laptop & tablets brands</p>
                            <p className="terms">Terms and conditions apply</p>

                            <button className="shop-btn">Shop</button>
                        </div>

                    </div>

                </div>
            </div>
        </>
    )
}

export default Category