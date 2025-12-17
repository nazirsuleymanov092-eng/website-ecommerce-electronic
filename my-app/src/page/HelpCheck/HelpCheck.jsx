import React from 'react'
import "./HelpCheck.css"

import endimg from "../../assets/Image/pexels-jakubzerdzicki-17036354.jpg"


const HelpCheck = () => {
    return (
        <>
            <div className="End-Container">

                <div className="End-Contend-Text">
                    <h1>Need Help? Check Out Our Help Center</h1>
                    <p>I'm a paragraph. Click here to add your own text and edit me. Let your users get to know you.</p>
                    <button>Go to Help Center</button>
                </div>

                <div className="End-Content-Image">

                    <img src={endimg} alt="endimg" />
                </div>

            </div>

        </>
    )
}

export default HelpCheck