import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Login() {
  const [data, setData] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const change = (e) => setData({ ...data, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("auth/login/", data);
      localStorage.setItem("token", res.data.access);
      navigate("/profile");
    } catch {
      setError("Login failed");
    }
  };

  return (
    <form onSubmit={submit}>
      <h2>Login</h2>
      <input name="username" placeholder="Username" onChange={change} required />
      <input name="password" type="password" placeholder="Password" onChange={change} required />
      <button>Login</button>
      <p>{error}</p>
    </form>
  );
}