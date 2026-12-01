import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";

export default function NotFound() {
  usePageMeta("Page not found — Nexiforce", "The page you are looking for could not be found.");
  return (
    <section className="bg-white min-h-[60vh] flex items-center justify-center">
      <div className="container-wide py-24 text-center">
        <p className="text-sm font-semibold text-brand">404</p>
        <h1 className="mt-2 text-3xl font-bold text-navy">Page not found</h1>
        <p className="mt-3 text-slate-600">The page you are looking for does not exist or has moved.</p>
        <Link to="/" className="mt-6 inline-block rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-blue-600 transition">
          Back to Home
        </Link>
      </div>
    </section>
  );
}