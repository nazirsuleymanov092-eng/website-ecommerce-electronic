import React from 'react'
import "./Brands.css"
import brimg from "../../assets/Image/ChatGPT Image Dec 3, 2025, 04_27_24 PM.png"
import brimg1 from "../../assets/Image/ChatGPT Image Dec 3, 2025, 04_27_32 PM.png"
import brimg2 from "../../assets/Image/ChatGPT Image Dec 3, 2025, 04_29_34 PM.png"
import brimg3 from "../../assets/Image/ChatGPT Image Dec 3, 2025, 04_29_48 PM.png"
import brimg4 from "../../assets/Image/Copilot_20251203_163816.png"



const Brands = () => {
    return (
        <>
            <div className="BrandsContainer">

                <div className="BrandsContent">

                    <h1>Brands</h1>

                    <div className="Brands-icons">
                        <img src={brimg} alt="brimg" />
                        <img src={brimg1} alt="brimg1" />
                        <img src={brimg2} alt="brimg2" />
                        <img src={brimg3} alt="brimg3" />
                        <img src={brimg4} alt="brimg4" />
                    </div>
                </div>

            </div>
        </>
    )
}

export default Brands