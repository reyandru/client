import React, { useState, useContext } from 'react'
import "../css/login.css";
import axios from 'axios';
import {useNavigate} from "react-router-dom";
import { AuthContext } from '../helpers/AuthContext';

function Login() {
 const [username, setUsername] = useState("");
 const [password, setPassword] = useState("");
 const {setAuthState} = useContext(AuthContext);

 let navigate = useNavigate();

 const login = () => {
  const data = {username: username, password: password};
  axios.post("http://localhost:3001/auth/login", data).then((response) => {
      if(response.data.error) {
        alert(response.data.error);
      }else{
        localStorage.setItem("accessToken", (response.data.token));
        setAuthState({
          username:response.data.username, 
          id:response.data.id, 
          status: true});
          
        navigate("/");
      }
  });
};

  return (
    <div className='login_container'>
      <div className='login-form'>          
        <h1>Login Page</h1>
      <label className='login-field labels'>
        Username
        <input id="login_field" type='text' onChange={(event) => {
          setUsername(event.target.value);
        }} placeholder='Enter your username'></input>
      </label>
 
     <label className='login_pass labels'>
        Password
        <input id="login_pass" type='password' onChange={(event) => {
          setPassword(event.target.value);
        }} placeholder='Enter your password'></input>
      </label>

        <button className='login-btn' onClick={login}>Login</button>

      </div>
    </div>
  )
}

export default Login
