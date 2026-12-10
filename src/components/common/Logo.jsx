import { Link } from "react-router-dom";

const Logo = ({ light = false, className = "" }) => (
  <Link to="/" className={`inline-flex items-center gap-2.5 ${className}`}>
    <span className="grid h-9 w-9 shrink-0 place-items-center bg-[#E10600] text-[0.7rem] font-extrabold tracking-tight text-white">
      CR
    </span>
    <span className="leading-none">
      <span className={`block font-['Manrope'] text-lg font-extrabold tracking-tight ${light ? "text-white" : "text-[#111111]"}`}>
        CRESCAT
      </span>
      <span className={`mt-0.5 block text-[0.58rem] font-semibold uppercase tracking-[0.16em] ${light ? "text-white/55" : "text-[#6B6B6B]"}`}>
        Consulting
      </span>
    </span>
  </Link>
);

export default Logo;
