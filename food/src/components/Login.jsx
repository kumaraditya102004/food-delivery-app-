import { useState } from "react";

function Login({ setIsLogin, setShowSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

 const loginUser = () => {

  if (email === "" || password === "") {
    alert("Please Enter Email & Password");
    return;
  }

  alert("✅ Login Successful");

  setIsLogin(true);

  localStorage.setItem("isLogin", "true");
};

  return (
    <div className="login-box">

      <h2>🍔 Aditya FoodHub Login</h2>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={loginUser}>
        Login
      </button>

      <p>
        Don't have an account?
      </p>

      <button
        onClick={() => setShowSignup(true)}
      >
        Signup
      </button>

    </div>
  );
}

export default Login;