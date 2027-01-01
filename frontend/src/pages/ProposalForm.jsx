import { useState } from "react";
import api from "../api";

export default function ProposalForm({ projectId }) {
  const [message, setMessage] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    try {
      await api.post("proposals/", { ...data, project: projectId });
      setMessage("Proposal sent!");
    } catch (err) {
      setMessage(JSON.stringify(err.response?.data || "Server error"));
    }
  };

  return (
    <form onSubmit={submit}>
      <input name="description" placeholder="Why you?" required />
      <input name="price" type="number" placeholder="Price" required />
      <input name="days" type="number" placeholder="Days" required />
      <button>Apply</button>
      <p>{message}</p>
    </form>
  );
}