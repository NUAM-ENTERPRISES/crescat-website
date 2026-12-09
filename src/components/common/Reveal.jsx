import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "../../utils/motion";

const Reveal = ({
  children,
  className = "",
  delay = 0,
  as = "div",
  stagger = false,
  once = true,
}) => {
  const Component = motion[as] || motion.div;

  if (stagger) {
    return (
      <Component
        initial="hidden"
        whileInView="visible"
        viewport={{ once, margin: "-60px" }}
        variants={staggerContainer(0.09, delay)}
        className={className}
      >
        {children}
      </Component>
    );
  }

  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-60px" }}
      variants={{
        hidden: fadeUp.hidden,
        visible: {
          ...fadeUp.visible,
          transition: { ...fadeUp.visible.transition, delay },
        },
      }}
      className={className}
    >
      {children}
    </Component>
  );
};

export const RevealItem = ({ children, className = "" }) => (
  <motion.div variants={fadeUp} className={className}>
    {children}
  </motion.div>
);

export default Reveal;