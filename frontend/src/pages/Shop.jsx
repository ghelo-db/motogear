import { useState } from "react";
import useDebounce from "../hooks/useDebounce";
import useFetch from "../hooks/useFetch";
import Pagination from "../components/Pagination";
import ProductGrid from "../components/ProductGrid";
import Status from "../components/Status";

export default function Shop() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const term = useDebounce(search.trim());

  const query = new URLSearchParams({ search: term, category, page });
  const { data, loading, error, reload } = useFetch(`/products?${query}`);
  const categories = useFetch("/categories");

  return (
    <>
      <h1 className="mb-4 text-3xl font-bold">All products</h1>

      <div className="mb-6 grid gap-3 sm:grid-cols-[1fr_16rem]">
        <input
          type="search"
          className="input"
          aria-label="Search products by name"
          placeholder="Search by product name"
          maxLength={100}
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(1);
          }}
        />
        <select
          className="input"
          aria-label="Filter by category"
          value={category}
          onChange={(event) => {
            setCategory(event.target.value);
            setPage(1);
          }}
        >
          <option value="">All categories</option>
          {categories.data?.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </div>

      <Status
        loading={loading}
        error={error}
        onRetry={reload}
        empty={data?.items.length === 0 && "No products match your search."}
      />
      {data && (
        <>
          <ProductGrid products={data.items} />
          <Pagination page={page} pages={data.pages} onChange={setPage} />
        </>
      )}
    </>
  );
}
