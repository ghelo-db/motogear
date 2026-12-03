import { useState } from "react";
import api, { errorMessage } from "../services/api";
import useDebounce from "../hooks/useDebounce";
import useFetch from "../hooks/useFetch";
import Pagination from "./Pagination";
import ProductForm, { emptyProduct } from "./ProductForm";
import Status from "./Status";
import StockBadge from "./StockBadge";
import { formatPrice } from "../utils/format";

export default function InventoryPanel() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const term = useDebounce(search.trim());
  const query = new URLSearchParams({ search: term, page, limit: 10 });
  const { data, loading, error, reload } = useFetch(`/products?${query}`);
  const categories = useFetch("/categories");

  const [draft, setDraft] = useState(emptyProduct);
  const [formKey, setFormKey] = useState(0);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");

  // A new key gives React a fresh form with new starting values.
  function openForm(values) {
    setDraft(values);
    setFormKey((key) => key + 1);
  }

  // Shared by save and delete: busy state, message, refresh.
  async function run(request) {
    setBusy(true);
    setNotice("");
    try {
      const response = await request();
      setNotice(response.data.message);
      reload();
      return true;
    } catch (err) {
      setNotice(errorMessage(err));
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function handleSave(product) {
    const saved = await run(() =>
      draft.id
        ? api.put(`/products/${draft.id}`, product)
        : api.post("/products", product)
    );
    if (saved) openForm(emptyProduct);
  }

  function handleEdit(product) {
    setNotice("");
    openForm({ ...product, price: String(product.price), stock: String(product.stock) });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(product) {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) return;

    const deleted = await run(() => api.delete(`/products/${product.id}`));
    if (!deleted) return;

    if (draft.id === product.id) openForm(emptyProduct);
    // If we removed the last row on this page, go back one page.
    if (data?.items.length === 1 && page > 1) setPage(page - 1);
  }

  return (
    <section>
      <ProductForm
        key={formKey}
        initial={draft}
        categories={categories.data || []}
        saving={busy}
        onSubmit={handleSave}
        onCancel={() => openForm(emptyProduct)}
      />
      {categories.error && <Status error={categories.error} onRetry={categories.reload} />}
      <p role="status" className="mb-3 font-semibold">{notice}</p>

      <input
        type="search"
        className="input mb-4"
        aria-label="Search inventory"
        placeholder="Search inventory by name"
        maxLength={100}
        value={search}
        onChange={(event) => {
          setSearch(event.target.value);
          setPage(1);
        }}
      />

      <Status
        loading={loading}
        error={error}
        onRetry={reload}
        empty={data?.items.length === 0 && "No products found."}
      />
      {data && (
        <>
          <div className="card overflow-x-auto !p-0">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100">
                <tr>
                  <th className="p-3">ID</th>
                  <th className="p-3">Product</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Price</th>
                  <th className="p-3">Stock</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((product) => (
                  <tr key={product.id} className="border-t border-slate-200">
                    <td className="p-3">{product.id}</td>
                    <td className="p-3 font-semibold">{product.name}</td>
                    <td className="p-3">{product.categoryName}</td>
                    <td className="p-3">{formatPrice(product.price)}</td>
                    <td className="p-3">{product.stock}</td>
                    <td className="p-3">
                      <StockBadge stock={product.stock} />
                    </td>
                    <td className="p-3">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleEdit(product)}
                          className="btn btn-secondary"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleDelete(product)}
                          className="btn bg-red-700 text-white hover:bg-red-800"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination page={page} pages={data.pages} onChange={setPage} />
        </>
      )}
    </section>
  );
}
