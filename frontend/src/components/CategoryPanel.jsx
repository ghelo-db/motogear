import { useState } from "react";
import api, { errorMessage } from "../services/api";
import useFetch from "../hooks/useFetch";
import Status from "./Status";

const emptyCategory = { name: "", description: "" };

export default function CategoryPanel() {
  const { data, loading, error, reload } = useFetch("/categories");
  const [form, setForm] = useState(emptyCategory);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");

  const handleChange = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value });

  async function run(request) {
    setBusy(true);
    setNotice("");
    try {
      const response = await request();
      setNotice(response.data.message);
      setForm(emptyCategory);
      reload();
    } catch (err) {
      setNotice(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const body = { name: form.name, description: form.description };
    run(() =>
      form.id ? api.put(`/categories/${form.id}`, body) : api.post("/categories", body)
    );
  }

  function handleDelete(category) {
    if (window.confirm(`Delete the category "${category.name}"?`)) {
      run(() => api.delete(`/categories/${category.id}`));
    }
  }

  return (
    <section>
      <form onSubmit={handleSubmit} className="card mb-4 grid gap-3 md:grid-cols-[1fr_2fr_auto]">
        <input name="name" className="input" aria-label="Category name" placeholder="Category name"
          required minLength={2} maxLength={80} value={form.name} onChange={handleChange} />
        <input name="description" className="input" aria-label="Description" placeholder="Description"
          maxLength={255} value={form.description} onChange={handleChange} />
        <div className="flex gap-2">
          <button type="submit" disabled={busy} className="btn btn-primary">
            {form.id ? "Update" : "Add"}
          </button>
          {form.id && (
            <button
              type="button"
              disabled={busy}
              onClick={() => setForm(emptyCategory)}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <p role="status" className="mb-3 font-semibold">{notice}</p>
      <Status loading={loading} error={error} onRetry={reload} />

      <ul className="space-y-3">
        {data?.map((category) => (
          <li key={category.id} className="card flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-bold">{category.name}</h2>
              <p className="text-sm text-slate-600">
                {category.description} ({category.productCount} products)
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={busy}
                onClick={() => setForm(category)}
                className="btn btn-secondary"
              >
                Edit
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => handleDelete(category)}
                className="btn bg-red-700 text-white hover:bg-red-800"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
