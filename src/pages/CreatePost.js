import React,{useEffect, useContext} from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import "../css/create_post.css";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate} from 'react-router-dom'; 
import { AuthContext } from '../helpers/AuthContext';


function CreatePost() {
  let history = useNavigate();
  const {authState} = useContext(AuthContext);

  const initialValues = {
    title: "",
    postText: "",
  };

  const validationSchema = Yup.object().shape({
    title: Yup.string().required("Title is required"), 
    postText: Yup.string().required("Post content is required"),
  });

  const onSubmit = (data) => {
    // console.log(data);
    axios.post("http://localhost:3001/posts", data, {
      headers:{accessToken:localStorage.getItem('accessToken')},
    }).then((response) => {
      history("/");
    });
  };


  useEffect(() => {
    if(!localStorage.getItem("accessToken")){
        history('/login');
    }
  }, []);

  return (
    <div className='post_container'>
      <Formik initialValues={initialValues} onSubmit={onSubmit} validationSchema={validationSchema}>
        <Form className="createPostForm">
          <h1>Create Post Page</h1>

          <div className='fields'>
            <label className='labels'>Title:</label>
            <ErrorMessage name='title' component="span" className="error-message" />
            <Field autoComplete="off" id="InputField" name="title" placeholder="Title" />
          </div>
          
        
          <div className='fields'>
            <label className='labels'>Post:</label>
            <ErrorMessage name='postText' component="span" className="error-message" />
            <Field autoComplete="off" id="InputField" name="postText" placeholder="Post" />
          </div>
      

         

          <button type='submit' className='sbmt_btn'>Create post</button>
        </Form>
      </Formik>
    </div>
  );
}

export default CreatePost;
