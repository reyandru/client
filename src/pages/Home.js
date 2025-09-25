import { React, useContext, useEffect, useState } from 'react';
import axios from 'axios';
import '../App.css';
import { useNavigate,Link } from 'react-router-dom';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import { AuthContext } from '../helpers/AuthContext';

function Home() {
  const [listOfPost, setListOfPost] = useState([]);
  const [likedPosts, setLikedPosts] = useState([]);
  const {authState} = useContext(AuthContext);
  let navigate = useNavigate();

  useEffect(() => {
    if(!localStorage.getItem("accessToken")){
      navigate('/login');
    }else{
    axios.get("http://localhost:3001/posts", 
      {headers: { accessToken: localStorage.getItem("accessToken") } },
    ).then((response) => {
      setListOfPost(response.data.listOfPosts);
      setLikedPosts(response.data.likedPosts.map((like) => {
        return like.PostId;
      })
    );
    });
  } 
  }, []);

  const likePost = (postId) => {
    axios.post("http://localhost:3001/likes", 
      { PostId: postId }, 
      { headers: { accessToken: localStorage.getItem("accessToken") } }
    ).then((response) => {
      setListOfPost(listOfPost.map((post) => {
        if (post.id === postId) {
          const isLiked = response.data.liked;
          if (isLiked) {
            return { ...post, Likes: [...post.Likes, 0], isLiked: true };
          } else {
            const likesArray = post.Likes;
            likesArray.pop();
            return { ...post, Likes: likesArray, isLiked: false };
          }
        } else {
          return post;
        }
      })
    );
      if(likedPosts.includes(postId)){
        setLikedPosts(likedPosts.filter((id) => {
          return id != postId;
        }));
      }else{
        setLikedPosts([...likedPosts,postId])
      } 
    });
  };

  return (
    <div className='App'>
      {listOfPost.map((value, key) => {
        return (
          <div className="post" key={key}>
            <div className='title'>{value.title}</div>
            <div className='post_text' onClick={() => navigate(`/post/${value.id}`)}>
              {value.postText}
            </div>
            <div className='username'>
              <Link to={`/profile/${value.UserId}`} className='userLink'> 
              {value.username}
              </Link>
              <div className='likes'>
                 <ThumbUpIcon  
                  onClick={() => likePost(value.id)} 
                  className={likedPosts.includes(value.id) ? 'liked' : 'not-liked'}
                 />

                <p>{value.Likes.length}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Home;