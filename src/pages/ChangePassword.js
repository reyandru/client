import React, { useState } from 'react'
import "../css/change_password.css";
import axios from "axios";

function ChangePassword() {
const [oldPassword, setOldPassword] = useState("");
const [newPassword, setNewPassword] = useState("");

const ChangePassword = () => {
  axios.put("http://localhost:3001/auth/changepassword", 
    {
      oldPassword: oldPassword, 
      newPassword:newPassword}, 
    {
      headers:{
        accessToken:localStorage.getItem('accessToken'),
      },
    }
  ).then((response) => {
    if(response.data.error){
      alert(response.data.error);
    }
  });
};

  return (
    <div className='change-password-container'>
      <div className='change-password-border'>
         <h1> Change Your Password</h1>
        <input 
          placeholder='Old Password' 
          onChange={(event) => {
            setOldPassword(event.target.value);
          }}
        ></input>
        <input   
        placeholder='New Password' 
          onChange={(event) => {
            setNewPassword(event.target.value);
          }}></input>
        <button onClick={ChangePassword}>Save Changes</button>
      </div>
    </div>
  )
}

export default ChangePassword
