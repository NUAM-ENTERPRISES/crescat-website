import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const MotionLink = ({ to, className = "", children, fullWidthMobile = true, ...props }) => (
  <motion.div
    whileHover={{ y: -2, scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    transition={{ type: "spring", stiffness: 420, damping: 22 }}
    className={fullWidthMobile ? "flex w-full sm:inline-flex sm:w-auto" : "inline-flex"}
  >
    <Link
      to={to}
      className={`btn-touch ${fullWidthMobile ? "w-full sm:w-auto justify-center" : ""} ${className}`}
      {...props}
    >
      {children}
    </Link>
  </motion.div>
);

export const MotionAnchor = ({ href, className = "", children, fullWidthMobile = true, ...props }) => (
  <motion.a
    href={href}
    className={`btn-touch ${fullWidthMobile ? "w-full sm:w-auto flex justify-center" : "inline-flex"} ${className}`}
    whileHover={{ y: -2, scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    transition={{ type: "spring", stiffness: 420, damping: 22 }}
    {...props}
  >
    {children}
  </motion.a>
);

export default MotionLink;