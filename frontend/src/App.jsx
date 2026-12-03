import useHashRoute from "./hooks/useHashRoute";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Admin from "./pages/Admin";

function Page({ page, param }) {
  if (page === "") return <Home />;
  if (page === "shop") return <Shop />;
  if (page === "product") return <ProductDetail key={param} id={param} />;
  if (page === "admin") return <Admin />;
  return <p>Page not found.</p>;
}

export default function App() {
  const route = useHashRoute();
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar page={route.page} />
      <main className="mx-auto max-w-6xl p-4 sm:p-6">
        <Page {...route} />
      </main>
    </div>
  );
}
