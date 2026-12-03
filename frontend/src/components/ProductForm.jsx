import { useState } from "react";
import api, { errorMessage } from "../services/api";
import ProductImage from "./ProductImage";

export const emptyProduct = {
  name: "",
  description: "",
  price: "",
  stock: "",
  categoryId: "",
  imageUrl: "",
  isFeatured: false,
};

const fields = [
  { name: "name", label: "Product name", required: true, minLength: 2, maxLength: 150 },
  {
    name: "price",
    label: "Price (PHP)",
    required: true,
    type: "number",
    min: 0,
    max: 99999999.99,
    step: "0.01",
  },
  { name: "stock", label: "Stock quantity", required: true, type: "number", min: 0, max: 1000000, step: 1 },
];

// One form for both adding and editing.
export default function ProductForm({ initial, categories, saving, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial);
  const isEditing = Boolean(initial.id);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  async function handleImage(event) {
    const input = event.target;
    const file = input.files[0];
    if (!file) return;

    const data = new FormData();
    data.append("image", file);
    setUploading(true);
    setUploadError("");
    try {
      const response = await api.post("/uploads", data);
      setForm((previous) => ({ ...previous, imageUrl: response.data.imageUrl }));
    } catch (err) {
      setUploadError(errorMessage(err));
      input.value = "";
    } finally {
      setUploading(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      categoryId: Number(form.categoryId),
      imageUrl: (form.imageUrl ?? "").trim(),
      isFeatured: Boolean(form.isFeatured),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="card mb-6 grid gap-4 md:grid-cols-2">
      <h2 className="text-xl font-bold md:col-span-2">
        {isEditing ? "Edit product" : "Add new product"}
      </h2>

      {fields.map(({ label, ...props }) => (
        <label key={props.name} className="block">
          {label}
          <input {...props} className="input mt-1" value={form[props.name]} onChange={handleChange} />
        </label>
      ))}

      <div>
        <label className="block">
          Product image (optional, max 2 MB)
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleImage}
            disabled={uploading || saving}
            className="input mt-1"
          />
        </label>
        {uploading && <p>Uploading...</p>}
        {uploadError && <p role="alert" className="text-red-700">{uploadError}</p>}
        {form.imageUrl && (
          <ProductImage
            src={form.imageUrl}
            alt="Preview"
            className="mt-2 h-32 w-32 rounded-lg"
          />
        )}
      </div>

      <label className="block">
        Category
        <select
          name="categoryId"
          required
          className="input mt-1"
          value={form.categoryId}
          onChange={handleChange}
        >
          <option value="">Choose a category</option>
          {categories.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </label>

      <label className="flex items-center gap-2 self-end p-2">
        <input type="checkbox" name="isFeatured" checked={Boolean(form.isFeatured)} onChange={handleChange} />
        Show on the home page
      </label>

      <label className="block md:col-span-2">
        Description
        <textarea
          name="description"
          required
          maxLength={2000}
          rows={3}
          className="input mt-1"
          value={form.description}
          onChange={handleChange}
        />
      </label>

      <div className="flex gap-2 md:col-span-2">
        <button type="submit" disabled={saving || uploading} className="btn btn-primary">
          {saving ? "Saving..." : isEditing ? "Update product" : "Save product"}
        </button>
        {isEditing && (
          <button type="button" onClick={onCancel} disabled={saving} className="btn btn-secondary">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}