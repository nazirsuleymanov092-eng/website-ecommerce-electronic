import React from 'react'
import "./DronePoster.css"

import drimage from "../../assets/Image/pexels-joshsorenson-1034812.jpg"



const DronePoster = () => {
    return (
        <>
            <div className="banner-container">

                <div className="Droneposter-container">
                    <div className="banner-left">
                        <div className="badge">Today's Special</div>
                        <h2 className="title">Best Arial View in Town</h2>

                        <h1 className="discount">
                            <span className="percent">30% </span>OFF
                        </h1>

                        <h3 className="subtitle">on professional camera drones</h3>

                        <p className="description">
                            Limited quantities. <br />
                            See product detail pages for availability.
                        </p>

                        <button className="shop-btn">Shop</button>
                    </div>

                    <div className="banner-right">
                        <img
                            src={drimage}
                            alt="drimage"
                        />
                    </div>

                </div>

            </div>

        </>
    )
}

export default DronePoster