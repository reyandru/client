import React from 'react'
import { Link } from 'react-router-dom'
import '../css/page_not_found.css';
import BrowserNotSupportedIcon from '@mui/icons-material/BrowserNotSupported';


function PageNotFound() {
  return (
    <div className='page_not_found'>
      <BrowserNotSupportedIcon className='notFoundIcon' fontSize=''></BrowserNotSupportedIcon>
      <h1>Page Not Found</h1>
      <h3>Go to Home Page<Link to="/" className='link'>Home page</Link></h3>
    </div>
  )
}

export default PageNotFound
