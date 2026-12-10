import { Link } from "react-router-dom";
import { ChevronRightIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import MotionLink from "./MotionLink";

const PageMasthead = ({ crumb, eyebrow, title, image, imageAlt }) => (
  <section className="bg-[#111111] pt-[7.5rem] text-white sm:pt-[8.25rem]">
    <div className="container-custom pb-10 pt-8 lg:pb-14">
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/50"
      >
        <Link to="/" className="hover:text-white">
          Home
        </Link>
        <ChevronRightIcon className="h-3 w-3" aria-hidden />
        <span className="text-white">{crumb}</span>
      </nav>
      <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[#E10600]">{eyebrow}</p>
      <h1 className="mt-3 max-w-3xl text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] text-white">{title}</h1>
    </div>
    {image && (
      <div className="relative h-44 w-full sm:h-56">
        <img src={image} alt={imageAlt || ""} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />
        <div className="absolute inset-y-0 left-0 w-1 bg-[#E10600]" />
      </div>
    )}
  </section>
);

export const RedClose = () => (
  <section className="bg-[#E10600] text-white">
    <div className="container-custom flex flex-col items-start justify-between gap-6 py-12 sm:py-16 md:flex-row md:items-center">
      <div>
        <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-white/80">Employers</p>
        <h2 className="mt-2 text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight">Ready to hire from India?</h2>
      </div>
      <MotionLink
        to="/contact"
        className="inline-flex items-center gap-2 bg-[#111111] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-black"
      >
        Talk to us
        <ArrowRightIcon className="h-4 w-4" />
      </MotionLink>
    </div>
  </section>
);

export default PageMasthead;
