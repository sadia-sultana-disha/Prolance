import { useEffect, useState } from "react";
import api from "../api";
import ProposalForm from "./ProposalForm";

const empty = { title: "", description: "", category: "", budget_min: "", budget_max: "",
  deadline: "", skills: "", deliverables: "", beginner_friendly: false };

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [me, setMe] = useState(null);
  const [filters, setFilters] = useState({ search: "", category: "", skill: "", budget: "", deadline: "" });
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  const load = () =>
    api.get("projects/", { params: filters })
      .then((res) => setProjects(res.data))
      .catch(() => setError("Please login first"));

  useEffect(() => {
    load();
    api.get("auth/profile/").then((res) => setMe(res.data)).catch(() => {});
  }, []);

  const create = async (e) => {
    e.preventDefault();
    try {
      await api.post("projects/", form);
      setForm(empty);
      setError("");
      load();
    } catch (err) {
      setError(JSON.stringify(err.response?.data || "Server error"));
    }
  };

  const input = (state, set, name, type = "text", required = false) => (
    <input type={type} placeholder={name} value={state[name]} required={required}
      onChange={(e) => set({ ...state, [name]: e.target.value })} />
  );

  const toggle = (p) =>
    api.patch(`projects/${p.id}/`, { status: p.status === "open" ? "closed" : "open" }).then(load);
  const remove = (p) => api.delete(`projects/${p.id}/`).then(load);

  return (
    <div className="container">
      {me?.role === "client" && (
        <form onSubmit={create}>
          <h2>Post a Project</h2>
          {input(form, setForm, "title", "text", true)}
          {input(form, setForm, "description", "text", true)}
          {input(form, setForm, "category", "text", true)}
          {input(form, setForm, "budget_min", "number", true)}
          {input(form, setForm, "budget_max", "number", true)}
          {input(form, setForm, "deadline", "date", true)}
          {input(form, setForm, "skills", "text", true)}
          {input(form, setForm, "deliverables")}
          <label>
            <input type="checkbox" checked={form.beginner_friendly}
              onChange={(e) => setForm({ ...form, beginner_friendly: e.target.checked })} />
            Beginner friendly
          </label>
          <button>Post</button>
        </form>
      )}

      <h2>Projects</h2>
      {input(filters, setFilters, "search")}
      {input(filters, setFilters, "category")}
      {input(filters, setFilters, "skill")}
      {input(filters, setFilters, "budget", "number")}
      {input(filters, setFilters, "deadline", "date")}
      <button onClick={load}>Search</button>
      <p>{error}</p>

      {projects.map((p) => (
        <div className="card" key={p.id}>
          <h3>{p.title} {p.beginner_friendly && "🌱"}</h3>
          <p>{p.description}</p>
          <p>{p.category} | {p.budget_min} - {p.budget_max} | {p.deadline}</p>
          <p>Skills: {p.skills}</p>
          <p>By {p.client_name} | {p.status}</p>
          {p.match && <p>Skill match: {p.match.percent}% | Missing: {p.match.missing.join(", ")}</p>}
          {me?.role === "freelancer" && p.status === "open" && <ProposalForm projectId={p.id} />}
          {me?.username === p.client_name && (
            <>
              <button onClick={() => toggle(p)}>Open/Close</button>
              <button onClick={() => remove(p)}>Delete</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}