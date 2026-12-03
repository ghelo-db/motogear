export default function StockBadge({ stock }) {
  const [label, style] =
    stock === 0
      ? ["Out of stock", "bg-red-100 text-red-800"]
      : stock <= 5
        ? [`Only ${stock} left`, "bg-amber-100 text-amber-900"]
        : ["In stock", "bg-green-100 text-green-800"];

  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${style}`}>
      {label}
    </span>
  );
}
