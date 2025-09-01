import './index.css'
import { LiaRupeeSignSolid } from "react-icons/lia";
import { FaStar } from "react-icons/fa";
import { useState, useEffect } from "react";

const RestaurentFoodItems = ({ foodItems, onCartUpdate }) => {
  const [cart, setCart] = useState({});


  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || {};
    setCart(storedCart);
  }, []);

  const updateCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    if (onCartUpdate) onCartUpdate(updatedCart);
  };

  const handleAdd = (item) => {
    const updatedCart = {
      ...cart,
      [item.id]: { ...item, quantity: 1 }
    };
    updateCart(updatedCart);
  };

  const handleIncrement = (id) => {
    const updatedCart = {
      ...cart,
      [id]: { ...cart[id], quantity: cart[id].quantity + 1 }
    };
    updateCart(updatedCart);
  };

  const handleDecrement = (id) => {
    if (cart[id].quantity === 1) {
      const updatedCart = { ...cart };
      delete updatedCart[id];
      updateCart(updatedCart);
    } else {
      const updatedCart = {
        ...cart,
        [id]: { ...cart[id], quantity: cart[id].quantity - 1 }
      };
      updateCart(updatedCart);
    }
  };

  return (
    <div className="food-item-card">
      {foodItems?.map(item => {
        const { id, name, cost, image_url, rating } = item;
        const inCart = cart[id];
        return (
          <div className="food-item" key={id}>
            <img src={image_url} className="food-image" alt={name} />
            <div className="food-details">
              <h1 className="food-name">{name}</h1>
              <div className="food-cost-container">
                <LiaRupeeSignSolid className="rupee-icon" color="#334155" size={16}/>
                <p className="food-cost">{cost}.00</p>
              </div>
              <div className="food-star-rating">
                <FaStar className="star-icon" color="#FFCC00" size={12}/>
                <span className="star-rating">{rating}</span>
              </div>

              {inCart ? (
                <div className="quantity-controls">
                  <button onClick={() => handleDecrement(id)}>-</button>
                  <span>{inCart.quantity}</span>
                  <button onClick={() => handleIncrement(id)}>+</button>
                </div>
              ) : (
                <button className="addButton" onClick={() => handleAdd(item)}>Add</button>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
};

export default RestaurentFoodItems;
