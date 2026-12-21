import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { site } from "../data/site";
import StackVisual from "./StackVisual";

export default function Hero() {
  return (
    <section className="on-dark overflow-hidden bg-navy text-white">
      <div className="container-page grid items-center gap-x-10 gap-y-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.12fr_1fr] lg:pb-20 lg:pt-14">
        <div>
          <p className="font-bold text-brand-300">{site.tagline}</p>
          <h1 className="mt-4 text-display">Digital Solutions for Growing Businesses.</h1>
          <p className="mt-6 max-w-xl text-lead text-slate-300">
            From professional websites to intelligent digital solutions, we help growing businesses use technology to work
            smarter, reach more customers and scale with confidence.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="btn btn-primary">
              Get a Quote <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/services" className="btn btn-on-dark">Explore Our Services</Link>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[34rem] lg:max-w-none">
          <StackVisual />
        </div>
      </div>
    </section>
  );
}
