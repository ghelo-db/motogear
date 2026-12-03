import { useState } from "react";
import api, { errorMessage, setToken } from "../services/api";

export default function AdminLogin({ onLogin }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleChange = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value });

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { data } = await api.post("/auth/login", form);
      setToken(data.token);
      onLogin();
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card mx-auto max-w-sm space-y-4">
      <h1 className="text-2xl font-bold">Admin login</h1>
      <label className="block">
        Username
        <input
          name="username"
          className="input mt-1"
          autoComplete="username"
          required
          value={form.username}
          onChange={handleChange}
        />
      </label>
      <label className="block">
        Password
        <input
          name="password"
          type="password"
          className="input mt-1"
          autoComplete="current-password"
          required
          value={form.password}
          onChange={handleChange}
        />
      </label>
      {error && <p role="alert" className="text-red-700">{error}</p>}
      <button type="submit" disabled={busy} className="btn btn-primary w-full">
        {busy ? "Signing in..." : "Log in"}
      </button>
    </form>
  );
}
