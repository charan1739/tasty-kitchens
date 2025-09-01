import { useState, useEffect } from "react";
import { LiaRupeeSignSolid } from "react-icons/lia";
import "./index.css";
import Header from "../Header";
import Footer from "../Footer";
import { useNavigate } from "react-router";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate()

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || {};
    setCart(Object.values(storedCart)); // object → array
  }, []);

  // Save cart back to localStorage
  const updateCartStorage = (updatedCart) => {
    setCart(updatedCart);
    const cartObj = {};
    updatedCart.forEach((item) => {
      cartObj[item.id] = item;
    });
    localStorage.setItem("cart", JSON.stringify(cartObj));
  };

  // Increase quantity
  const increaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    updateCartStorage(updatedCart);
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      )
      .filter((item) => item.quantity > 0); // remove if 0
    updateCartStorage(updatedCart);
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.cost * item.quantity,
    0
  );

  const payment = () => {
    localStorage.removeItem("cart");
    setCart([]);
    navigate("/payment-success");
  }

  return (
    <>
      <Header />
      {cart.length > 0 ? (<><div className="cart-bg-container">
        <div className="cart-container">
          {/* Header */}
          <div className="cart-row cart-header">
            <h1>Item</h1>
            <h1>Quantity</h1>
            <h1>Price</h1>
          </div>

          {/* Items */}
          {cart.map((item) => {
            const { id, name, cost, image_url, quantity } = item;
            return (
              <div className="cart-row cart-item" key={id}>
                <div className="cart-food-details">
                  <img src={image_url} className="cart-food-image" alt={name} />
                  <h1 className="cart-food-name">{name}</h1>
                </div>
                <div className="cart-quantity">
                  <button
                    className="quantity-btn"
                    onClick={() => decreaseQuantity(id)}
                  >
                    –
                  </button>
                  <span className="quantity-value">{quantity}</span>
                  <button
                    className="quantity-btn"
                    onClick={() => increaseQuantity(id)}
                  >
                    +
                  </button>
                </div>
                <div className="cart-price">
                  <LiaRupeeSignSolid />
                  {cost * quantity}
                </div>
              </div>
            );
          })}

          {/* Footer */}
          <div className="cart-footer">
            <div className="cart-row">
              <h1 className="order-total-text">Order Total :</h1>
              <div></div>
              <h1 className="order-total-price">
                <LiaRupeeSignSolid /> {totalPrice}
              </h1>
            </div>
            <button className="place-order-btn" onClick={payment}>Place Order</button>
          </div>
        </div>
      </div>
      <Footer/>
      </>) : (
        <div className="empty-cart-container">
          <img
            src="https://res.cloudinary.com/dmtisuhma/image/upload/v1756547040/cooking_1_azphvy.png"
            alt="empty cart"
            className="empty-cart-image"/>
          <h1 className="empty-cart-text">No Orders Yet!</h1>
          <p className="empty-cart-subtext">Your cart is empty. Add something from the menu.</p>
          <button className="order-btn" onClick={() => navigate('/')}>Order Now</button>
        </div>
      )}
    </>
  );
};

export default Cart;
