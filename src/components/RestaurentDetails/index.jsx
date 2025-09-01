import './index.css';

import Header from '../Header';
import Footer from '../Footer';
import { useParams } from 'react-router';
import { useState } from 'react';
import { useEffect } from 'react';
import Cookies from 'js-cookie';
import { FaStar } from "react-icons/fa";
import { FaRupeeSign } from "react-icons/fa";
import RestaurentFoodItems from '../RestaurentFoodItems';

const RestaurentDetails = () => {
    const {id} = useParams();

    const [restaurantDetails, setRestaurantDetails] = useState([]);

    useEffect(() => {
      const fetchRestaurantDetails = async () => {
        const apiUrl = `https://apis.ccbp.in/restaurants-list/${id}`;
        const jwtToken = Cookies.get("jwt_token");
        const options = {
          method: "GET",
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        }
        try {
          const response = await fetch(apiUrl,options);
          if (response.ok) {
            const data = await response.json();
            
            setRestaurantDetails(data);

          } else {
            console.error("Failed to fetch restaurant details");
          }
        } catch (error) {
          console.error("Error fetching restaurant details:", error);
        }
      };

      fetchRestaurantDetails();
    },[])

    return (
      <>
      <Header />
      <div className='restaurent-bg-container'>
        <div className='restaurent-logos-container'>
          <div className='restaurent-details-card'>
              <img src={restaurantDetails.image_url} alt={restaurantDetails.name} className='restaurent-logo'/>
              <div className='restaurent-info'>
                <h1 className='restaurent-name'>{restaurantDetails.name}</h1>
                <p className='restaurent-cuisine'>{restaurantDetails.cuisine}</p>
                <p className='restaurent-location'>{restaurantDetails.location}</p>
                <div className='restaurent-rating-container'>
                  <div className='star-rating-container'>
                    <div>
                      <FaStar className='star-icon' color='#ffffff' size={12}/>
                      <span className='restaurent-rating'>{restaurantDetails.rating}</span>
                    </div>
                    <p className='total-reviews'>{restaurantDetails.reviews_count}+ Ratings</p>
                  </div>
                  <div className='line'></div>

                  <div className='cost-container'>

                    <div className='rupees-cost-container'>
                      <FaRupeeSign className='rupee-icon' color='#ffffff' size={14}/>
                      <p className='cost-per-person'>{restaurantDetails.cost_for_two}</p>
                    </div>
                    
                    <p className='cost-text'>Cost for two</p>
                  </div>
                </div>
              </div>
          </div>
        </div>
      </div>

      <div className='food-items-container'>
        <RestaurentFoodItems id={restaurantDetails.id} foodItems={restaurantDetails.food_items}/>
      </div>
      
      <Footer />
      </>
    )
}

export default RestaurentDetails;