import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function ProductImage({ src, alt, className = "" }) {
  const [failedSrc, setFailedSrc] = useState(null);

  if (!src || failedSrc === src) {
    return (
      <div className={`grid place-items-center bg-slate-200 text-sm text-slate-600 ${className}`}>
        No image
      </div>
    );
  }

  return (
    <img
      src={src.startsWith("/uploads/") ? new URL(src, API_URL).href : src}
      alt={alt}
      loading="lazy"
      onError={() => setFailedSrc(src)}
      className={`object-cover ${className}`}
    />
  );
}