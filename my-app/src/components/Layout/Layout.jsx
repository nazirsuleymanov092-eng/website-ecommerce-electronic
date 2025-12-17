import React from 'react'
import "./Layout.css"
import Header from '../Header/Header'
import Footer from '../Footer/Footer'
import { Outlet } from "react-router-dom"
import TopButton from '../../page/TopButton/TopButton'



const Layout = ({cart}) => {
    return (
        <>
            <div className="Container-Layout">
                <Header cart={cart} />
                <main>
                    <Outlet />
                </main>
                <Footer />
                < TopButton />
            </div>

        </>


    )
}

export default Layout