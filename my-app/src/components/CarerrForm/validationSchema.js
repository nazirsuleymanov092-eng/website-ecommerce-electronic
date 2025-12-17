import * as Yup from "yup";

export const validationSchema = Yup.object({
    firstName: Yup.string().required("Enter a first name."),
    lastName: Yup.string().required("Enter a last name."),
    email: Yup.string()
        .email("Enter an email address like example@mysite.com.")
        .required("Email is required."),
    startDate: Yup.date().required("Select a start date."),
    resume: Yup.string().url("Enter a valid URL.")
});