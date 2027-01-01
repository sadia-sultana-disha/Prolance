import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Register() {
  const [data, setData] = useState({ username: "", email: "", password: "", role: "freelancer" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const change = (e) => setData({ ...data, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("auth/register/", data);
      navigate("/login");
    } catch (err) {
      setError(JSON.stringify(err.response?.data || "Server error"));
    }
  };

  return (
    <form onSubmit={submit}>
      <h2>Register</h2>
      <input name="username" placeholder="Username" onChange={change} required />
      <input name="email" type="email" placeholder="Email" onChange={change} required />
      <input name="password" type="password" placeholder="Password" onChange={change} required />
      <select name="role" onChange={change}>
        <option value="freelancer">Freelancer</option>
        <option value="client">Client</option>
      </select>
      <button>Register</button>
      <p>{error}</p>
    </form>
  );
}