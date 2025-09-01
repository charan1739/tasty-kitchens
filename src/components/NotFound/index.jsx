import { use } from 'react'
import './index.css'
import { useNavigate } from 'react-router'

const NotFound = () =>{ 
  const navigate = useNavigate()

  return(
   <div className='not-found-bg-container'>
      <img src='https://res.cloudinary.com/dmtisuhma/image/upload/v1756548358/erroring_1_z2rwec.png'/>
      <h1>Page Not Found</h1>
      <p>We are sorry, the page you requested could not be found. <br/> Please go back to the homepage</p>
      <button onClick={() => navigate('/')}>Home Page</button>
   </div>
)}

export default NotFound