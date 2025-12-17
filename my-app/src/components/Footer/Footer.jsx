import React from 'react'
import "./Footer.css"
import { Link } from "react-router-dom"
import img from "../../assets/Image/Group 3 .png"
import img1 from "../../assets/Image/Group 2 .png"
import img2 from "../../assets/Image/Group 19.png"
import img3 from "../../assets/Image/Group 18.png"
import img4 from "../../assets/Image/Group 17.png"
import img5 from "../../assets/Image/Group 22.png"
import img6 from "../../assets/Image/Group 1 .png"
import img7 from "../../assets/Image/Group 1.png"

const Footer = () => {
    return (
        <>
            <section className="Footer-Container">
                <div className="Footer-Main">

                    <div className="Footer-One">
                        <div className="Store-Location">
                            <h1>Store Location</h1>

                            <div className="P-Text">
                                <p>500 Terry Francine Street San Francisco, CA 94158 info@mysite.com 123-456-7890</p>
                            </div>
                        </div>


                        <div className="Icons-Part">
                            <Link ><i class="fa-brands fa-facebook-f"></i></Link>
                            <Link ><i class="fa-brands fa-instagram"></i></Link>
                            <Link ><i class="fa-brands fa-twitter"></i></Link>
                            <Link ><i class="fa-brands fa-youtube"></i></Link>
                        </div>
                    </div>

                    <div className="Shop-part">
                        <div className="Shop-Text">
                            <h1>Shop</h1>
                        </div>


                        <div className="Links-part">
                            <Link >Shop All</Link>
                            <Link >Computers</Link>
                            <Link >Tablets</Link>
                            <Link >Drones & Cameras</Link>
                            <Link >Aduio</Link>
                            <Link >Mobile</Link>
                            <Link >T.V & Home Cinema</Link>
                            <Link >Werable tech</Link>
                            <Link >Sale</Link>
                        </div>
                    </div>

                    <div className="Customer-Support-part">

                        <div className="Custome-Text">
                            <h1>Customer Support</h1>
                        </div>

                        <div className="Customer-Support-Links">
                            <Link to={"/contact"}>Contact</Link>
                            <Link to={"/helpcenter"}>HelpCenter</Link>
                            <Link to={"/about"}>About</Link>
                            <Link>Careers</Link>
                        </div>

                    </div>

                    <div className="Policy-part">

                        <div className="Policy-Text">
                            <h1>Policy</h1>
                        </div>

                        <div className="Policy-Links">
                            <Link>Shipping & Returns</Link>
                            <Link>Terms & Conditions</Link>
                            <Link>Payment Methods </Link>
                            <Link>FAQ</Link>
                        </div>

                    </div>
                </div>

                <div className="Footer-Body">

                    <div className="Footer-Body-Contnet">

                        <div className="Line"></div>

                        <h1>We accept the following paying methods</h1>

                        <div className="Credit-Cards">

                            <img src={img} alt="img" />
                            <img src={img1} alt="img1" />
                            <img src={img2} alt="img2" />
                            <img src={img3} alt="img3" />
                            <img src={img6} alt="img6" />
                            <img src={img4} alt="img4" />
                            <img src={img5} alt="img5" />
                            <img src={img7} alt="img7" />
                        </div>

                    </div>

                    <div className="Footer-End-Text">
                        <h1>© 2025 by TechNova. Powered and secured by Wix</h1>
                    </div>
                </div>


            </section>


        </>
    )
}

export default Footer