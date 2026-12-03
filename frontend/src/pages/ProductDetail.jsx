import useFetch from "../hooks/useFetch";
import ProductImage from "../components/ProductImage";
import Status from "../components/Status";
import StockBadge from "../components/StockBadge";
import { formatPrice } from "../utils/format";

export default function ProductDetail({ id }) {
  const { data: product, loading, error, reload } = useFetch(
    `/products/${encodeURIComponent(id)}`
  );

  if (!product) {
    return <Status loading={loading} error={error} onRetry={reload} />;
  }

  return (
    <>
      <a href="#/shop" className="text-brand-700 underline">
        Back to shop
      </a>
      <article className="card mt-4 grid gap-6 md:grid-cols-2">
        <ProductImage
          src={product.imageUrl}
          alt={product.name}
          className="aspect-[4/3] w-full rounded-lg"
        />
        <div className="space-y-3">
          <p className="text-sm uppercase text-slate-600">{product.categoryName}</p>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-3xl font-black text-brand-700">
            {formatPrice(product.price)}
          </p>
          <StockBadge stock={product.stock} />
          <p className="whitespace-pre-line">{product.description}</p>
          <p className="text-sm text-slate-600">Available units: {product.stock}</p>
        </div>
      </article>
    </>
  );
}
