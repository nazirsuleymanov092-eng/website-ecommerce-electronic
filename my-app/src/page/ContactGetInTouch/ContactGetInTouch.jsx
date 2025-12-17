import React from 'react'
import "./ContactGetInTouch.css"
import { Formik, Form } from "formik";
import { TextField, Button, Box } from "@mui/material";
import { validationSchema } from "../../components/CarerrForm/validationSchema"
import { setLocale } from 'yup';



const ContactGetInTouch = () => {
    return (
        <>

            <div className="ContactGetInTouch-container">

                <div className="ContactGetInTouch-text">
                    <h1>Get in Touch</h1>
                </div>

                <div className="thec-lines"></div>

                <div className="GetInTouch-content">

                    <div className="clock-location">

                        <div className="OpeningHours">

                            <h1>Opening Hoursа</h1>

                            <p>Mon - Fri: 8am - 8pm</p>
                            <p>Saturday: 9am - 7pm</p>
                            <p>Sunday: 9am - 8pm</p>
                        </div>


                        <div className="StoreLocation">

                            <h1>Store Location</h1>

                            <p>500 Terry Francine Street San Francisco, CA 94158 info@mysite.com 123-456-7890</p>
                        </div>


                    </div>



                    <div className="GetInTouch-Forms">
                        <div className="Forms-Text">
                            <h1> We're here to help!</h1>
                            <p>Fill out the form with any query on your mind and we'll get back to you as soon as possible</p>
                        </div>

                        <div className="Main-Forms">
                            <Formik
                                initialValues={{
                                    firstName: "",
                                    lastName: "",
                                    email: "",
                                    phone: "",
                                    resume: ""
                                }}
                                validationSchema={validationSchema}
                                onSubmit={(values) => {
                                    console.log("Form submitted:", values);
                                    // Burada API-yə göndərə bilərsən (axios ilə)
                                }}
                            >
                                {({ values, errors, touched, handleChange }) => (
                                    <Form>
                                        <Box
                                            sx={{
                                                width: "600px",
                                                height: "500px",
                                                borderRadius: "8px",
                                                display: "flex",
                                                flexDirection: "column",
                                                gap: 3
                                            }}
                                        >
                                            <TextField
                                                label="First Name *"
                                                name="firstName"
                                                value={values.firstName}
                                                onChange={handleChange}
                                                error={touched.firstName && Boolean(errors.firstName)}
                                                helperText={touched.firstName && errors.firstName}
                                            />

                                            <TextField
                                                label="Last Name *"
                                                name="lastName"
                                                value={values.lastName}
                                                onChange={handleChange}
                                                error={touched.lastName && Boolean(errors.lastName)}
                                                helperText={touched.lastName && errors.lastName}
                                            />

                                            <TextField
                                                label="Email *"
                                                name="email"
                                                type="email"
                                                value={values.email}
                                                onChange={handleChange}
                                                error={touched.email && Boolean(errors.email)}
                                                helperText={touched.email && errors.email}
                                            />

                                            <TextField label="Phone" name="phone" value={values.phone} onChange={handleChange} />

                                            <TextField
                                                label="Leave us a message..."
                                                name="resume"
                                                value={values.resume}
                                                onChange={handleChange}
                                            />

                                            <Button
                                                type="submit"
                                                variant="contained"
                                                sx={{ backgroundColor: "purple", alignSelf: "flex-end" }}
                                            >
                                                Submit
                                            </Button>
                                        </Box>
                                    </Form>
                                )}
                            </Formik>

                        </div>

                    </div>

                </div>

            </div>


        </>
    )
}

export default ContactGetInTouch