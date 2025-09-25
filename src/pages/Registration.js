import React from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from "yup";
import "../css/register.css";
import axios from 'axios';


function Registration() {
  const initialValues = {
    username: "",
    password: "",
  };

  const validationSchema = Yup.object().shape({
    username: Yup.string().min(3).max(15).required("Username field is required"),
    password: Yup.string().min(4).max(20).required("Password field is required")

  });

    const onSubmit = (data) => {
      axios.post("http://localhost:3001/auth", data).then(() => {
        alert("SUCCESSFULLY REGISTERED" + data);
      })
    };

  return (
    <div className='register_container'>
      <Formik 
      initialValues={initialValues}
      onSubmit={onSubmit}
      validationSchema={validationSchema}
      >
        <Form className='registerForm'>
          <h1>Registration Page</h1>
          <div className='register-field'>
            <label className='labels'>Username:</label>
            <ErrorMessage name='username' component="span" className="error-message" />
            <Field 
            autocomplete="off"
            id="register_field"
            name="username"
            placeholder="Enter a Username"
            />
          </div>

          <div className="register-field">
            <label className='labels'>Password:</label>
            <ErrorMessage name='password' component="span" className="error-message" />
            <Field 
            type="password"
            autocomplete="off"
            id="register_field"
            name="password"
            placeholder="Enter a Password"
            />
          </div>
          <button type='submit' className='register-btn'>Register</button>

        </Form>
        
      </Formik>
    </div>
  )
}

export default Registration
