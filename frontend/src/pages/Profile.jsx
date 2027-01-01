import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Profile() {
  const [data, setData] = useState(null);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    api.get("auth/profile/")
      .then((res) => setData(res.data))
      .catch(() => navigate("/login"));
  }, [navigate]);

  if (!data) return <p>Loading...</p>;

  const change = (e) => setData({ ...data, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.patch("auth/profile/", { ...data, hourly_rate: data.hourly_rate || null });
      setMessage("Saved!");
    } catch (err) {
      setMessage(JSON.stringify(err.response?.data || "Server error"));
    }
  };

  const field = (name, label) => (
    <input name={name} placeholder={label} value={data[name] || ""} onChange={change} />
  );

  return (
    <form onSubmit={submit}>
      <h2>{data.username} ({data.role})</h2>
      {field("bio", "Bio")}
      {data.role === "freelancer" ? (
        <>
          {field("skills", "Skills: Python, Django")}
          {field("hourly_rate", "Hourly rate")}
          {field("portfolio_link", "Portfolio link (https://...)")}
        </>
      ) : (
        field("company_name", "Company name")
      )}
      <button>Save</button>
      <p>{message}</p>
    </form>
  );
}