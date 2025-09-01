import "./index.css";
import Header from "../Header";
import Slider from "react-slick";  
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import PopularRestaurantsHeader from "../PopularRestaurantsHeader";
import PopularRestaurants from "../PopularRestaurants";
import Footer from "../Footer";
import { Navigate } from "react-router";

const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  pauseOnHover: true,
};

const Home = () => {  

  const jwtToken = Cookies.get("jwt_token");
  if (jwtToken == undefined) {
    <Navigate to="/login" replace />;
  }

  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => { 
    const fetchRestaurants = async () => {
      const jwtToken = Cookies.get("jwt_token");
      const apiUrl = "https://apis.ccbp.in/restaurants-list";

      const options = {
        method: "GET",
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      };

      try {
        const response = await fetch(apiUrl, options);
        if (response.ok) {
          const data = await response.json();
          setRestaurants(data.restaurants);
        } else {
          console.error("Failed to fetch restaurants");
        }
      } catch (error) {
        console.error("Error fetching restaurants:", error);
      }
    };

    fetchRestaurants();
  },[])

  const topRestaurants = restaurants.slice(0, 9) 

  return (
    <>
      <Header />
      <div className="home-hero-section">
        <Slider {...settings}>
          <div><img src='https://assets.ccbp.in/frontend/react-js/restaurants-app-project/carousel-images-jammu-special.jpg' className="carousel"/></div>
          <div><img src='https://assets.ccbp.in/frontend/react-js/restaurants-app-project/carousel-images-rajasthani-special.jpg' className="carousel"/></div>
          <div><img src='https://assets.ccbp.in/frontend/react-js/restaurants-app-project/carousel-images-uttar-pradesh-special.jpg' className="carousel"/></div>
          <div><img src='https://assets.ccbp.in/frontend/react-js/restaurants-app-project/carousel-images-north-indian-special.jpg' className="carousel"/></div>
        </Slider>
      </div>

      <div className="popular-restaurants-header">
        <PopularRestaurantsHeader />
          <div className="popular-restaurants-list">
            {topRestaurants.map(each => (
              <PopularRestaurants 
                key={each.id} 
                restaurantDetails={each} 
              />
            ))}
          </div>
      </div>
      
      <Footer/>
    </>
  );
};

export default Home;
