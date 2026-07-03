import { useState, useEffect } from "react";
import Home from "./pages/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import "./App.css";

function App() {
  // ---------------- LOGIN ----------------

  const [isLogin, setIsLogin] = useState(
    JSON.parse(localStorage.getItem("isLogin")) || false
  );

  const [showSignup, setShowSignup] =
    useState(false);

  useEffect(() => {
    localStorage.setItem(
      "isLogin",
      JSON.stringify(isLogin)
    );
  }, [isLogin]);

  // ---------------- SEARCH ----------------

  const [search, setSearch] =
    useState("");

  const [ratingFilter,
    setRatingFilter] =
    useState(false);

  const [cuisine,
    setCuisine] =
    useState("All");

  // ---------------- CART ----------------

  const [cart, setCart] =
    useState(
      JSON.parse(
        localStorage.getItem("cart")
      ) || []
    );

  useEffect(() => {
    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );
  }, [cart]);

  // ---------------- CHECKOUT ----------------

  const [name, setName] =
    useState("");

  const [mobile, setMobile] =
    useState("");

  const [address, setAddress] =
    useState("");

  const [payment, setPayment] =
    useState("COD");

  // ---------------- COUPON ----------------

  const [coupon, setCoupon] =
    useState("");

  // ---------------- DARK MODE ----------------

  const [darkMode,
    setDarkMode] =
    useState(
      JSON.parse(
        localStorage.getItem("darkMode")
      ) || false
    );

  useEffect(() => {
    localStorage.setItem(
      "darkMode",
      JSON.stringify(darkMode)
    );
  }, [darkMode]);

  // ---------------- ORDER ----------------

  const [orders, setOrders] =
    useState(
      JSON.parse(
        localStorage.getItem("orders")
      ) || []
    );

  useEffect(() => {
    localStorage.setItem(
      "orders",
      JSON.stringify(orders)
    );
  }, [orders]);

  const [orderPlaced,
    setOrderPlaced] =
    useState(false);

  // ---------------- BILL ----------------

  const subtotal =
    cart.reduce(
      (total, item) =>
        total + item.price,
      0
    );

  const gst =
    Math.round(subtotal * 0.05);

  const deliveryCharge =
    cart.length > 0 ? 40 : 0;

  const platformFee =
    cart.length > 0 ? 5 : 0;

  const discount =
    coupon === "ADITYA50"
      ? 50
      : 0;

  const total =
    subtotal +
    gst +
    deliveryCharge +
    platformFee -
    discount;

  // ---------------- LOGOUT ----------------

  const logout = () => {
    setIsLogin(false);
  };

  return (
    <div
      className={
        darkMode
          ? "dark-theme"
          : ""
      }
    >

      <nav className="navbar">

        <h2>
          🍔 Aditya FoodHub
        </h2>

        <ul>

          <li>Home</li>

          <li>Restaurants</li>

          <li>
            Cart 🛒 ({cart.length})
          </li>

          <li>

            <button
              className="theme-btn"
              onClick={() =>
                setDarkMode(
                  !darkMode
                )
              }
            >
              {darkMode
                ? "☀️"
                : "🌙"}
            </button>

          </li>

          <li>

            {isLogin ? (

              <button
                className="login-btn"
                onClick={logout}
              >
                Logout
              </button>

            ) : (

              <button
                className="login-btn"
                onClick={() =>
                  setShowSignup(false)
                }
              >
                Login
              </button>

            )}

          </li>

        </ul>

      </nav>

      {!isLogin && (
        <>
          {showSignup ? (
            <Signup
              setShowSignup={
                setShowSignup
              }
            />
          ) : (
            <Login
              setIsLogin={
                setIsLogin
              }
              setShowSignup={
                setShowSignup
              }
            />
          )}
        </>
      )}

      {isLogin && (
        <>
          <section className="hero">

            <h1>
              Hungry?
            </h1>

            <p>
              Order Food From Your
              Favourite Restaurant
            </p>

            <input
              type="text"
              placeholder="Search Restaurant or Location..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
            />

            <br />

            <button
              className="filter-btn"
              onClick={() =>
                setRatingFilter(
                  !ratingFilter
                )
              }
            >
              {ratingFilter
                ? "Show All"
                : "4.5+ Rating"}
            </button>

            <div className="cuisine-buttons">

              <button
                onClick={() =>
                  setCuisine("All")
                }
              >
                All
              </button>

              <button
                onClick={() =>
                  setCuisine("Indian")
                }
              >
                Indian
              </button>

              <button
                onClick={() =>
                  setCuisine("Chinese")
                }
              >
                Chinese
              </button>

              <button
                onClick={() =>
                  setCuisine("Pizza")
                }
              >
                Pizza
              </button>

              <button
                onClick={() =>
                  setCuisine("Fast Food")
                }
              >
                Fast Food
              </button>

            </div>
                      </section>

          <Home
            search={search}
            ratingFilter={ratingFilter}
            cuisine={cuisine}
            cart={cart}
            setCart={setCart}
          />

          <div className="cart-section">
            <h2>🛒 Cart Items ({cart.length})</h2>

            {cart.length === 0 ? (
              <p>Cart Empty</p>
            ) : (
              <>
                {cart.map((item, index) => (
                  <div
                    className="cart-item"
                    key={index}
                  >
                    <span>{item.name}</span>

                    <span>₹{item.price}</span>

                    <button
                      className="remove-btn"
                      onClick={() =>
                        setCart(
                          cart.filter(
                            (_, i) =>
                              i !== index
                          )
                        )
                      }
                    >
                      Remove
                    </button>
                  </div>
                ))}

                <div className="bill">

                  <input
                    type="text"
                    placeholder="Coupon Code (ADITYA50)"
                    value={coupon}
                    onChange={(e) =>
                      setCoupon(
                        e.target.value
                      )
                    }
                  />

                  <p>
                    Subtotal
                    <span>₹{subtotal}</span>
                  </p>

                  <p>
                    GST (5%)
                    <span>₹{gst}</span>
                  </p>

                  <p>
                    Delivery
                    <span>
                      ₹{deliveryCharge}
                    </span>
                  </p>

                  <p>
                    Platform Fee
                    <span>
                      ₹{platformFee}
                    </span>
                  </p>

                  <p>
                    Discount
                    <span>
                      ₹{discount}
                    </span>
                  </p>

                  <h3>
                    Total
                    <span>
                      ₹{total}
                    </span>
                  </h3>

                </div>
              </>
            )}
          </div>

          <div className="checkout-section">

            <h2>🧾 Checkout</h2>

            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

            <input
              type="number"
              placeholder="Mobile Number"
              value={mobile}
              onChange={(e) =>
                setMobile(
                  e.target.value
                )
              }
            />

            <textarea
              placeholder="Enter Address"
              value={address}
              onChange={(e) =>
                setAddress(
                  e.target.value
                )
              }
            />

            <h3>
              Payment Method
            </h3>

            <select
              value={payment}
              onChange={(e) =>
                setPayment(
                  e.target.value
                )
              }
            >
              <option value="COD">
                Cash On Delivery
              </option>

              <option value="UPI">
                UPI
              </option>

              <option value="Card">
                Credit / Debit Card
              </option>

            </select>

            {payment === "UPI" && (
              <div className="upi-box">
                <h3>
                  UPI Payment
                </h3>

                <p>
                  UPI ID :
                  <strong>
                    aditya102004@ibl
                  </strong>
                </p>
              </div>
            )}

            <button
              className="place-order-btn"
              onClick={() => {

                const newOrder = {
                  id:
                    "FD" +
                    Math.floor(
                      Math.random() *
                        100000
                    ),

                  total,

                  payment,

                  items: cart.length,

                  status:
                    "Preparing",

                  date:
                    new Date().toLocaleString(),
                };

                setOrders([
                  newOrder,
                  ...orders,
                ]);

                setOrderPlaced(true);

                setCart([]);

                setCoupon("");

              }}
            >
              Place Order
            </button>

          </div>

          {orderPlaced && (

            <div className="success-box">

              <h2>
                🎉 Order Placed Successfully
              </h2>

              <p>
                Your Food is being prepared 🍕
              </p>

            </div>

          )}

          <div className="order-history">

            <h2>
              📦 Order History
            </h2>

            {orders.length === 0 ? (

              <p>No Orders Yet</p>

            ) : (

              orders.map((order) => (

                <div
                  className="order-card"
                  key={order.id}
                >

                  <h3>
                    Order ID :
                    {order.id}
                  </h3>

                  <p>
                    Date :
                    {order.date}
                  </p>

                  <p>
                    Items :
                    {order.items}
                  </p>

                  <p>
                    Payment :
                    {order.payment}
                  </p>

                  <p>
                    Total :
                    ₹{order.total}
                  </p>

                  <p>
                    Status :
                    {order.status}
                  </p>

                </div>

              ))

            )}

          </div>

        </>
      )}

    </div>
  );
}

export default App;