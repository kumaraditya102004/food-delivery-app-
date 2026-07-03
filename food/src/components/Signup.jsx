import { useState } from "react";

function Signup({ setShowSignup }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signupUser = () => {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    const user = {
      name,
      email,
      password,
    };

    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );

    alert("✅ Signup Successful");

    setShowSignup(false);
  };

  return (
    <div className="login-box">
      <h2>🍔 Create Account</h2>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      <button onClick={signupUser}>
        Signup
      </button>

      <p>Already have an account?</p>

      <button
        onClick={() =>
          setShowSignup(false)
        }
      >
        Login
      </button>
    </div>
  );
}

export default Signup;