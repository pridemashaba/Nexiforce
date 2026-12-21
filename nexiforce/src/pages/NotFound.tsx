import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="container-page py-section">
      <p className="font-bold text-brand">Error 404</p>
      <h1 className="mt-3 text-h1">We could not find that page</h1>
      <p className="mt-4 max-w-measure text-lead text-ink-soft">
        The address may be mistyped, or the page may have moved. These links will get you back on track.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/" className="btn btn-primary">Go to the home page</Link>
        <Link to="/services" className="btn btn-outline">See our services</Link>
        <Link to="/contact" className="btn btn-outline">Contact us</Link>
      </div>
    </section>
  );
}
