import { React, useEffect, useState, useContext } from 'react';
import { useParams,useNavigate } from 'react-router-dom';
import axios from 'axios';
import "../css/post_byId.css";
import {AuthContext} from "../helpers/AuthContext";
import DeleteIcon from '@mui/icons-material/Delete';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';


function Post() {
  let { id } = useParams();
  const [postObject, setPostObject] = useState({}); 
  const [comments, setComments] = useState ([]);
  const [newComment, setNewComment] = useState ("");
  const {authState} = useContext(AuthContext);
  let navigate = useNavigate();
  
  useEffect(() => {
    axios.get(`http://localhost:3001/posts/byId/${id}`).then((response) => {
      setPostObject(response.data);
    });

      axios.get(`http://localhost:3001/comments/${id}`).then((response) => {
        setComments(response.data);
    });
    
  }, []);

  const addComment = () => {
    axios.post("http://localhost:3001/comments", {
      commentBody:newComment, 
      PostId: id
    },
    {
      headers: {
        accessToken: localStorage.getItem("accessToken"),
      },
    }
  
  ).then((response) => {
    if(response.data.error){
      console.log(response.data.error);
    }else{
      const commentToAdd = {commentBody: newComment, username: response.data.username};
      setComments([...comments, commentToAdd ]);
      setNewComment("");
      }
    });
  };

  const deleteComment = (id) => {
    axios.delete(`http://localhost:3001/comments/${id}`, {
      headers: {accessToken: localStorage.getItem('accessToken')},
    }).then(() => {
      setComments(comments.filter((val) => {
        return val.id != id;
      })
    );
    });
  };

  const deletePost = (id) => {
    axios.delete(`http://localhost:3001/posts/${id}`, {
      headers: {accessToken: localStorage.getItem('accessToken')},
    }).then(() => {
      navigate('/');
      alert('Post Deleted Successfully!');
    })
  };

  const editPost = (option) => {
    if(option === "title"){
      let newTitle = prompt("Enter new Title: ");
      axios.put("http://localhost:3001/posts/title", 
        {newTitle:newTitle, id:id},
        {headers: {accessToken: localStorage.getItem('accessToken')},
    });

    setPostObject({...postObject, title: newTitle});   
    }else{
      let newPostText = prompt("Enter new Text: ");
       axios.put("http://localhost:3001/posts/postText", 
        {newText:newPostText, id:id},
        {headers: {accessToken: localStorage.getItem('accessToken')},
    });
    setPostObject({...postObject, postText: newPostText});   

    }
  };

  return (
    <div className='post-section'>
      <div className='post-container'>
        <div className="post-object">
          <div className='post-title' onClick={() => {
            if(authState.username === postObject.username){
            editPost("title");
            }
          }}
          >{postObject.title}</div>
          <div className='post-text'
          onClick={() => {
            if(authState.username === postObject.username){
              editPost("body");
            }
          }}>{postObject.postText}
          </div>

          <div className='post-username'>{postObject.username}
            {authState.username === postObject.username &&(
              <DeleteForeverIcon className='dlt-post' fontSize='' onClick={() => {deletePost(postObject.id)}}></DeleteForeverIcon>
              )}
            
          </div>
        </div> 
      </div>

      <div className='comsec'>
        <div className='listOfComments'>
            {comments.map((comment, key) => {
              return <div key={key} className='comment'>
                <div className='user-comment'><label className='userComment'>{comment.username} </label>
                {comment.commentBody}</div>

                {authState.username === comment.username && 
                  <DeleteIcon className='dlt-cmmnt' fontSize='' onClick={() => {deleteComment(comment.id)}}></DeleteIcon>
              }
                </div>
            })}
        </div>
        <div className='addCommentContainer'>
          <input type='text' placeholder='Comment here' autoComplete='off' value={newComment} className='com-input' onChange={(event) => {setNewComment(event.target.value)}}/>
            <ArrowForwardIosIcon className='sbt-btn' fontSize='' onClick={addComment}></ArrowForwardIosIcon>
        </div>
      </div>  
    </div>
  );
}

export default Post;
