import './index.css'
import Header from '../Header'
import { useNavigate } from 'react-router'

const PaymentSuccess = () => {
  
  const navigate = useNavigate()
  
  return(
  <>
    <Header />

    <div className="payment-success-container">
      <img
        src="https://res.cloudinary.com/dmtisuhma/image/upload/v1756551346/check-circle.1_1_achgsj.png"
        alt="success"
        className="success-image"
      />
      <h1 className="success-heading">Payment Successful</h1>
      <p className="success-message">
      Thank you for ordering <br/> Your payment is successfully completed.
      </p>
      <button className="success-btn" onClick={() => navigate('/', {replace: true})}>Go To Home Page</button>
    </div>
  </>
)}
export default PaymentSuccess