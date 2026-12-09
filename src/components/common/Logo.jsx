import { Link } from "react-router-dom";

const Logo = ({ light = false, className = "" }) => {
  const textColor = light ? "text-white" : "text-[#0D0D0D]";

  return (
    <Link to="/" className={`inline-flex items-center gap-0.5 ${className}`}>
      <span
        className={`font-['Montserrat'] text-2xl md:text-3xl font-extrabold tracking-tight ${textColor}`}
      >
        CR
        <span className="relative inline-block">
          <span className="opacity-0">E</span>
          <span className="absolute inset-0 flex flex-col justify-center gap-[3px] py-1">
            <span className="block h-[3px] w-[0.65em] bg-[#E4271F]" />
            <span className="block h-[3px] w-[0.65em] bg-[#E4271F]" />
            <span className="block h-[3px] w-[0.65em] bg-[#E4271F]" />
          </span>
        </span>
        SCAT
      </span>
    </Link>
  );
};

export default Logo;