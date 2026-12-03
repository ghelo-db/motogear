import ProductImage from "./ProductImage";
import StockBadge from "./StockBadge";
import { formatPrice } from "../utils/format";

export default function ProductGrid({ products }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <li key={product.id}>
          <a
            href={`#/product/${product.id}`}
            className="card flex h-full flex-col gap-2 transition hover:shadow-lg"
          >
            <ProductImage
              src={product.imageUrl}
              alt={product.name}
              className="aspect-[4/3] w-full rounded-lg"
            />
            <p className="text-xs uppercase text-slate-600">{product.categoryName}</p>
            <h3 className="font-bold">{product.name}</h3>
            <p className="mt-auto text-lg font-bold text-brand-700">
              {formatPrice(product.price)}
            </p>
            <div>
              <StockBadge stock={product.stock} />
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}
