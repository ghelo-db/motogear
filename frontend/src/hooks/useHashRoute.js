import { useEffect, useState } from "react";

// A tiny router: #/shop, #/product/3, #/admin
export default function useHashRoute() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const onChange = () => {
      setHash(window.location.hash);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  const [page = "", param] = hash.replace(/^#\/?/, "").split("/");
  return { page, param };
}
