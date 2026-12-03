import { useState } from "react";
import CategoryPanel from "../components/CategoryPanel";
import InventoryPanel from "../components/InventoryPanel";
import StatsPanel from "../components/StatsPanel";

const tabs = {
  overview: ["Overview", StatsPanel],
  inventory: ["Inventory", InventoryPanel],
  categories: ["Categories", CategoryPanel],
};

export default function AdminDashboard({ onLogout }) {
  const [tab, setTab] = useState("overview");
  const Panel = tabs[tab][1];

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Admin dashboard</h1>
        <button type="button" onClick={onLogout} className="btn btn-secondary">
          Log out
        </button>
      </div>
      <div className="mb-5 flex flex-wrap gap-2">
        {Object.entries(tabs).map(([key, [label]]) => (
          <button
            key={key}
            type="button"
            aria-pressed={tab === key}
            onClick={() => setTab(key)}
            className={`btn ${tab === key ? "btn-primary" : "btn-secondary"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <Panel />
    </>
  );
}
