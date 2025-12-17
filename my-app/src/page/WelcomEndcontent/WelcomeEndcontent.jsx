import React from 'react'
import "./WelcomeEndcontent.css"
import iconimg from "../../assets/image/motorcycle-delivery-icon-symbol-pictogram-600nw-2455723917.webp"
import iconimg1 from "../../assets/Image/icons8-package-100.png"
import iconimg2 from "../../assets/image/icons8-percentage-100.png"
import iconimg3 from "../../assets/image/24-hour-clock.png"


const WelcomeEndcontent = () => {
    return (
        <>
            <div className="WelcomeEndcontent">

                <div className="Well-Container">

                    <div className="Icon-cards">
                        <img src={iconimg} alt="iconimg" />
                        <h1 id='crub'>Curb-side pickup</h1>
                    </div>
                    <div className="Icon-cards">
                        <img src={iconimg1} alt="iconimg1" />
                        <h1 id='free'>Free shipping on orders over $50</h1>
                    </div>
                    <div className="Icon-cards">
                        <img src={iconimg2} alt="iconimg2" />
                        <h1 id='low'>Low prices guaranteed</h1>
                    </div>
                    <div className="Icon-cards">
                        <img src={iconimg3} alt="iconimg3" />
                        <h1 id='Available'> Available to you 24/7</h1>
                    </div>

                </div>

            </div>

        </>
    )
}

export default WelcomeEndcontent