import React from 'react'
import './Newsletter.css'

const Newsletter = () => {
    return (
        <>
            <div className="Newsletter-container">


                <div className="Newsletter-content">

                    <h1>Newsletter</h1>

                    <p>Sign up to receive updates on new arrivals and special offers</p>

                    <div className="input-buton-content">

                        <input type="email" placeholder="Email *" />

                        <button className="btn-Subscribe">Subscribe</button>
                    </div>

                    <label class="checkbox-part">
                        <input class="chek" type="checkbox" />
                        <span class="label-text">Yes, subscribe me to your newsletter. *</span>
                    </label>


                </div>


            </div>
        </>
    )
}

export default Newsletter