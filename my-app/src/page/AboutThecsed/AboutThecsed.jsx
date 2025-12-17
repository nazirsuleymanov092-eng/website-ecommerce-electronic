import React from 'react'
import "./AboutThecSed.css"
import abimg from "../../assets/Image/pexels-luna-lovegood-4087400.jpg"
import abimg1 from "../../assets/Image/pexels-mikhail-nilov-6893917.jpg"
import abimg2 from "../../assets/Image/pexels-teona-swift-6913723.jpg"
import { Formik, Form } from "formik";
import { TextField, Button, Box } from "@mui/material";
import { validationSchema } from "../../components/CarerrForm/validationSchema"
import { setLocale } from 'yup';



const AboutThecsed = () => {
    return (
        <>
            <div className="AboutThec-container">

                <div className="AboutThec-content">

                    <div className="AboutThec-headText">
                        <h1>About TechNova</h1>


                        <div className="thec-line"></div>
                    </div>

                    <div className="About-ThecPart-one">

                        <img src={abimg} alt="abimg" />

                        <div className="Thec-text">
                            <p>I'm a paragraph. Click here to add your own text and edit me. It’s easy. Just click “Edit Text” or double click me to add your own content and make changes to the font. Feel free to drag and drop me anywhere you like on your page. I’m a great place for you to tell a story and let your users know a little more about you.</p>

                            <p>This is a great space to write a long text about your company and your services. You can use this space to go into a little more detail about your company. Talk about your team and what services you provide. Tell your visitors the story of how you came up with the idea for your business and what makes you different from your competitors. Make your company stand out and show your visitors who you are.</p>
                        </div>

                    </div>


                    <div className="thec-line"></div>

                </div>



                <div className="Careers-content">

                    <div className="carrers-text">
                        <h1>Careers</h1>
                        <p>Check out our job postings & opportunities waiting for you</p>
                    </div>

                    <div className="Careers-forms">

                        <div className="carrers-left">
                            <img src={abimg1} alt="abimg1" />
                        </div>

                        <Formik
                            initialValues={{
                                firstName: "",
                                lastName: "",
                                email: "",
                                phone: "",
                                position: "",
                                startDate: "",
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
                                            height: "580px",
                                            margin: "auto",
                                            padding: 3,
                                            border: "1px solid #ccc",
                                            borderRadius: "8px",
                                            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                                            display: "flex",
                                            flexDirection: "column",
                                            gap: 2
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

                                        <TextField label="Position You Apply for" name="position" value={values.position} onChange={handleChange} />

                                        <TextField
                                            label="Available Start Date *"
                                            name="startDate"
                                            type="date"
                                            InputLabelProps={{ shrink: true }}
                                            value={values.startDate}
                                            onChange={handleChange}
                                            error={touched.startDate && Boolean(errors.startDate)}
                                            helperText={touched.startDate && errors.startDate}
                                        />

                                        <TextField
                                            label="Link to Resume"
                                            name="resume"
                                            value={values.resume}
                                            onChange={handleChange}
                                            error={touched.resume && Boolean(errors.resume)}
                                            helperText={touched.resume && errors.resume}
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


                        <div className="carrers-right">
                            <img src={abimg2} alt="abimg2" />
                        </div>
                    </div>

                    <div className="void-end">

                    </div>
                </div>

            </div>

        </>
    )
}

export default AboutThecsed