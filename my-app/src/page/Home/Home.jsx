import React from 'react'
import "./Home.css"
import Welcome from '../Welcome/Welcome'
import WelcomeEndcontent from '../WelcomEndcontent/WelcomeEndcontent'
import ProductSlider from '../ProductSlider/ProductSlider'
import Category from '../Category/Category'
import Onsale from '../OnSale/Onsale'
import DronePoster from '../DronePoster/DronePoster'
import Brands from '../Brands/Brands'
import HelpCheck from '../HelpCheck/HelpCheck'
import Newsletter from '../Newsletter/Newsletter'

const Home = () => {


    return (
        <>
            <Welcome />
            <WelcomeEndcontent />
            <ProductSlider />
            <Category />
            <Onsale />
            <DronePoster />
            <Brands />
            <Newsletter/>
            <HelpCheck />
        </>
    )
}

export default Home