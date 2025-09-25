import React, {useEffect, useState, useContext}from 'react';
import "../css/profile.css";
import { useParams,useNavigate } from 'react-router-dom';
import axios from 'axios';
import {AuthContext} from "../helpers/AuthContext";

function Profile() {
  let { id } = useParams();
  const [username, setUsername] = useState("");
  const [listOfPost, setListOfPost] = useState([]);
  let navigate = useNavigate();
  const {authState} = useContext(AuthContext);


   useEffect(() => {
    axios.get(`http://localhost:3001/auth/basicinfo/${id}`).then((response) => {
        setUsername(response.data.username);
    });

     axios.get(`http://localhost:3001/posts/byUserId/${id}`).then((response) => {
        setListOfPost(response.data);
    });
   },[]);
  return (
    <div className='profile-container'>
        <div className='basic-info'>
          <h2>Username: {username}</h2>
          {authState.username === username &&
          (
          <button onClick={() => {
            navigate("/changepassword");
          }} className='changePassBtn'>Change My Password</button>
          )
          }
        </div>
        <div className='user-post'>
          <h2>List of Post</h2>

          {listOfPost.map((value, key) => {
        return (
          <div className="prfl-post" key={key}>
            <div className='prfl-title'>{value.title}</div>
            <div className='prfl-post_text' onClick={() => navigate(`/post/${value.id}`)}>
              {value.postText}
            </div>
            <div className='prfl-username'>
              {value.username}
        
              <div className='prfl-likes'>
                
                <p>{value.Likes.length}</p>
              </div>
            </div>
          </div>
        );
      })}
        </div>
    </div>
  )
}

export default Profile
