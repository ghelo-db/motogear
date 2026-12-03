import useFetch from "../hooks/useFetch";
import Status from "./Status";
import { formatPrice } from "../utils/format";

export default function StatsPanel() {
  const { data, loading, error, reload } = useFetch("/stats");
  if (!data) return <Status loading={loading} error={error} onRetry={reload} />;

  const cards = [
    ["Products", data.totalProducts],
    ["Categories", data.totalCategories],
    ["Units in stock", data.totalUnits],
    ["Inventory value (at selling price)", formatPrice(data.inventoryValue)],
    ["Low stock (1-5)", data.lowStock],
    ["Out of stock", data.outOfStock],
  ];

  return (
    <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map(([label, value]) => (
        <div key={label} className="card">
          <dt className="text-sm text-slate-600">{label}</dt>
          <dd className="mt-1 text-3xl font-bold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
