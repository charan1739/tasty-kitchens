import { FaStar } from "react-icons/fa";
import "./index.css";
import { Link } from "react-router";


const PopularRestaurants = props => {
  const { restaurantDetails } = props;
  if (!restaurantDetails) return null
  const {name, cuisine, image_url, id, user_rating} = restaurantDetails;
  const{ rating, total_reviews, rating_color, rating_text } = user_rating;

  return (
    <Link to={`/popular-restaurants/${id}`} className="restaurant-link">
    <div className="restaurant-card"> 
      <img src={image_url} alt={name} className="restaurant-image"/>
      <div className="restaurant-details">
        <h1 className="restaurant-name">{name}</h1>
        <p className="cuisine">{cuisine}</p>
        <div className="rating-container">
          <FaStar className="star-icon" />
          <span className="rating">{rating}</span>
          <span className="total-reviews">({total_reviews} ratings)</span>
        </div>

      </div>
    </div>
    </Link>
  )

};

export default PopularRestaurants;
