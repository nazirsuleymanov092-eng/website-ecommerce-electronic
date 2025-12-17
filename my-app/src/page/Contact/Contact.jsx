import React from 'react'
import "./Contact.css"
import ContactGetInTouch from '../ContactGetInTouch/ContactGetInTouch'
import Newsletter from '../Newsletter/Newsletter'
import HelpCheck from '../HelpCheck/HelpCheck'
const Contact = () => {
    return (
        <>
            <ContactGetInTouch />
            <Newsletter />
            <HelpCheck/>
        </>
    )
}

export default Contact