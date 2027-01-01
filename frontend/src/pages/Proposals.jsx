import { useEffect, useState } from "react";
import api from "../api";

export default function Proposals() {
  const [list, setList] = useState([]);
  const [me, setMe] = useState(null);

  const load = () => api.get("proposals/").then((res) =>
    setList(res.data.sort((a, b) => b.match.percent - a.match.percent)));

  useEffect(() => {
    load();
    api.get("auth/profile/").then((res) => setMe(res.data));
  }, []);

  const decide = (id, accept) => api.post(`proposals/${id}/decide/`, { accept }).then(load);
  const withdraw = (id) => api.delete(`proposals/${id}/`).then(load);

  return (
    <div className="container">
      <h2>Proposals</h2>
      {list.map((p) => (
        <div className="card" key={p.id}>
          <h3>{p.project_title}</h3>
          <p>{p.freelancer_name}: {p.description}</p>
          <p>Price: {p.price} | Days: {p.days} | {p.status}</p>
          <p>Match: {p.match.percent}%</p>
          <p>Matched: {p.match.matched.join(", ")}</p>
          <p>Missing: {p.match.missing.join(", ")}</p>
          {p.status === "pending" && me?.role === "client" && (
            <>
              <button onClick={() => decide(p.id, true)}>Accept</button>
              <button onClick={() => decide(p.id, false)}>Reject</button>
            </>
          )}
          {p.status === "pending" && me?.role === "freelancer" && (
            <button onClick={() => withdraw(p.id)}>Withdraw</button>
          )}
        </div>
      ))}
    </div>
  );
}