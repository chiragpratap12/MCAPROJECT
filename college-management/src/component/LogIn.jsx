import { useState } from "react";
import "./Login.css";
import API from "../api";

export default function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/login", { email, password });
      console.log("Sending:", { email, password });
      console.log("responce", { res: res?.data });

      // token nahi hai, isliye sirf user data store karo
      localStorage.setItem("user", JSON.stringify(res.data));

      setUser({
        name: res.data.name,
        role: res.data.role
      });
    }catch (err) {
  console.log("FULL ERROR:", err);
  console.log("err.response:", err.response);
  console.log("err.message:", err.message);
  
  alert(err?.response?.data?.message || "Login failed");
}


  };

  return (
    <div className="login-bg">
      <form className="login-card" onSubmit={login}>
        <h2>College Management System</h2>

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}
