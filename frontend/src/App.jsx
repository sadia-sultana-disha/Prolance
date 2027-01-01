import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import "./App.css";
import Projects from "./pages/Projects"; 
import Proposals from "./pages/Proposals";

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/register">Register</Link>
        <Link to="/login">Login</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/proposals">Proposals</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/projects" element={<Projects />} /> 
        <Route path="/proposals" element={<Proposals />} /> 
        
      </Routes>
    </BrowserRouter>
  );
}