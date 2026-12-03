import useFetch from "../hooks/useFetch";
import ProductGrid from "../components/ProductGrid";
import Status from "../components/Status";

export default function Home() {
  const { data, loading, error, reload } = useFetch("/products?featured=true&limit=4");

  return (
    <>
      <section className="rounded-2xl bg-slate-900 px-6 py-12 text-white sm:px-10">
        <h1 className="text-3xl font-black sm:text-5xl">
          Parts and gear for your ride
        </h1>
        <p className="mt-3 text-slate-300">
          Motorcycle parts and accessories only. Check prices and availability.
        </p>
        <a href="#/shop" className="btn btn-primary mt-6 inline-block">
          Browse products
        </a>
      </section>

      <h2 className="mt-10 mb-4 text-2xl font-bold">Featured products</h2>
      <Status
        loading={loading}
        error={error}
        onRetry={reload}
        empty={data?.items.length === 0 && "No featured products yet."}
      />
      {data && <ProductGrid products={data.items} />}
    </>
  );
}
