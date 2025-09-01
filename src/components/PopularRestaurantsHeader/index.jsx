import './index.css'
import { BsFilterLeft } from "react-icons/bs";
const PopularRestaurantsHeader = () => {

return(
    <div className="popular-restaurants-header2">
        <h2>Popular Restaurants</h2>
        <div className='popular-restaurants-subheader'>
            <p>Select Your favourite restaurant special dish and make your day happy...</p>
            <div>
                <BsFilterLeft className='filter-icon'/>
                <span className='filter-text'>Sort By</span>
                <select className='filter-select'>
                    <option value="Highest">Highest Rating</option>
                    <option value="Lowest">Lowest Rating</option>
                </select>
            </div>
        </div>
        <hr/>
    </div>
)

}

export default PopularRestaurantsHeader