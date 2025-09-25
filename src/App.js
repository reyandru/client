import './App.css';
import { BrowserRouter as Router, Route, Routes, Link, useSearchParams} from "react-router-dom";  
import Home from './pages/Home';
import CreatePost from './pages/CreatePost';
import Post from './pages/Post';
import Registration from './pages/Registration';
import Login from './pages/Login';
import PageNotFound from './pages/PageNotFound';
import Profile from './pages/Profile';
import ChangePassword from './pages/ChangePassword';
import { AuthContext } from './helpers/AuthContext';
import { useState, useEffect, use } from 'react';
import axios from 'axios';


function App() { 
const [authState, setAuthState] = useState({
  username:"", 
  id:0, 
  status:false,});


useEffect(() =>{
    axios.get("http://localhost:3001/auth/auth", {
      headers: {
      accessToken:localStorage.getItem("accessToken"),
    },}).then((response) => {
      if(response.data.error){
        setAuthState({...authState, status:false}); 
      }else{
         setAuthState({ 
          username:response.data.username, 
          id:response.data.id, 
          status:true,
        }); 
      }
    });
}, []); 


 const logout = ()=>{
  localStorage.removeItem("accessToken");
  setAuthState({
  username:"", 
  id:0, 
  status:false,});
 }
 
  return (
    <div className="app">
      <AuthContext.Provider value={{authState, setAuthState}}>
        <Router>
        <div className='header'> 

          <div className='username-side'>
            {authState.status && (
                <p>Hello! <b>{authState.username}</b></p>
            )}
            
          </div>

          <div className='navs'>
              
          {!authState.status ? (
            <>
              <Link to="/login" className='links'>Login</Link>
              <Link to="/registration" className='links'>Register</Link>
            </>
            ) : (
              <>
              <Link to={`/profile/${authState.id}`} className='links'>Profile</Link>
              <Link to="/" className='links'>Home</Link>
              <Link to="/createpost" className='links'>Create A Post</Link>
              <button className='logout-btn' onClick={logout}>Logout</button>
              </>
            )}
          </div>
        </div>
          <Routes>
            <Route path="/" exact element={<Home />} />
            <Route path="/createpost" exact element={<CreatePost />} />
            <Route path="/post/:id" exact element={<Post />} />
            <Route path="/registration" exact element={<Registration />} /> 
            <Route path="/login" exact element={<Login />} />
            <Route path="/profile/:id" exact element={<Profile />} />
            <Route path="/changepassword" exact element={<ChangePassword />} />
            <Route path="*" exact element={<PageNotFound />} />
          </Routes>
        </Router>
      </AuthContext.Provider>
    </div>
  );
}

export default App;
