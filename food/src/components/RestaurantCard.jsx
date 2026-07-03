import { useState } from "react";

function RestaurantCard({
  restaurant,
  cart,
  setCart,
}) {

  const [favorite, setFavorite] =
    useState(false);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (item) => {

    const index = cart.findIndex(
      (cartItem) =>
        cartItem.id === item.id &&
        cartItem.name === item.name
    );

    if (index !== -1) {
      const newCart = [...cart];
      newCart.splice(index, 1);
      setCart(newCart);
    }
  };

  const getQuantity = (item) => {
    return cart.filter(
      (cartItem) =>
        cartItem.id === item.id &&
        cartItem.name === item.name
    ).length;
  };

  return (
    <div className="card">

      <div className="image-box">

        <img
          src={restaurant.image}
          alt={restaurant.name}
        />

        <button
          className="fav-btn"
          onClick={() =>
            setFavorite(!favorite)
          }
        >
          {favorite ? "❤️" : "🤍"}
        </button>

        <span className="offer-tag">
          20% OFF
        </span>

      </div>

      <div className="card-content">

        <h2>{restaurant.name}</h2>

        <p>
          📍 {restaurant.location}
        </p>

        <p>
          🍽️ {restaurant.cuisine}
        </p>

        <p>
          ⭐ {restaurant.rating}
        </p>

        <p>
          🚚 Delivery :
          25-30 mins
        </p>

        <p className="free-delivery">
          ✅ Free Delivery
        </p>

        <h3>
          Menu
        </h3>

        {restaurant.menu.map((item) => (

          <div
            key={item.id}
            className="menu-item"
          >

            <div>

              <h4>
                {item.name}
              </h4>

              <p>
                ₹{item.price}
              </p>

            </div>

            <div className="cart-buttons">

              <button
                className="minus-btn"
                onClick={() =>
                  removeFromCart(item)
                }
              >
                -
              </button>

              <span className="qty">
                {getQuantity(item)}
              </span>

              <button
                className="add-btn"
                onClick={() =>
                  addToCart(item)
                }
              >
                +
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default RestaurantCard;