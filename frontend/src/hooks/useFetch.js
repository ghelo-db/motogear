import { useCallback, useEffect, useState } from "react";
import api, { errorMessage } from "../services/api";

// Loading, error and cancel logic written once, used by every page.
export default function useFetch(url) {
  const [state, setState] = useState({ url: null, data: null, error: "" });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    api
      .get(url, { signal: controller.signal })
      .then((res) => setState({ url, data: res.data, error: "" }))
      .catch((error) => {
        if (!controller.signal.aborted) {
          setState({ url, data: null, error: errorMessage(error) });
        }
      });
    // Cancel old requests so a slow reply cannot replace a newer one.
    return () => controller.abort();
  }, [url, version]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);
  const loading = state.url !== url;

  return {
    data: loading ? null : state.data,
    error: loading ? "" : state.error,
    loading,
    reload,
  };
}
