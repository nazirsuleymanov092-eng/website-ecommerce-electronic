import React from 'react'
import "./Header.css"
import { Link } from "react-router-dom"
import { NavLink } from "react-router-dom";



const Header = ({cart}) => {

    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <>
            <header>
                <section className="Header-One">
                    <div className="Head-text">
                        Free Shipping for orders over $50
                    </div>

                    <div className="Link-Number-Content">


                        <nav>
                            <ul>
                                <li id="Home">
                                    <NavLink
                                        to="/"
                                        end
                                        className={({ isActive }) => isActive ? "active-link" : "link"}
                                    >
                                        Home
                                    </NavLink>
                                </li>
                                <li id="About">
                                    <NavLink
                                        to="/about"
                                        className={({ isActive }) => isActive ? "active-link" : "link"}
                                    >
                                        About
                                    </NavLink>
                                </li>
                                <li id="Contact">
                                    <NavLink
                                        to="/contact"
                                        className={({ isActive }) => isActive ? "active-link" : "link"}
                                    >
                                        Contact
                                    </NavLink>
                                </li>
                                <li id="HelpCenter">
                                    <NavLink
                                        to="/helpcenter"
                                        className={({ isActive }) => isActive ? "active-link" : "link"}
                                    >
                                        HelpCenter
                                    </NavLink>
                                </li>

                            </ul>
                        </nav>

                        <div className="Number">
                            Call Us 123-456-7890
                        </div>
                    </div>

                </section>

                <section className="Header-Two">

                    <div className="Header-Logo">
                        <h1>TechNova</h1>
                    </div>

                    <div className="Shopping-product">

                        <Link to={"/product"}>
                            <button>All Product</button>
                        </Link>

                    </div>

                    <div className="All-Icon">

                        <div className="Search">
                            <Link to={"/search"}>
                                <i className="fa-solid fa-magnifying-glass"></i>
                            </Link>

                        </div>

                        <div className="User">
                            <Link to={"/register"}>
                                <i className="fa-solid fa-user"></i>
                            </Link>

                        </div>

                        <div className="Heart">
                            <Link to={"/favorite"}>
                                <i className="fa-regular fa-heart"></i>
                            </Link>

                        </div>

                        <div className="Shopping">
                            <Link to={"/shopping"} className="cart-icon">
                                <i className="fa-solid fa-cart-shopping"></i>
                                {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
                            </Link>

                        </div>

                    </div>

                </section>

            </header>
        </>
    )
}

export default Header