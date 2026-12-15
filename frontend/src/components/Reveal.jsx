import { motion, useReducedMotion } from "framer-motion";

/* Rivelo allo scroll riutilizzabile per tutte le sezioni */
export const Reveal = ({ children, delay = 0, y = 12, className = "" }) => { const reduce = useReducedMotion(); return (
  <motion.div
    className={className}
    initial={reduce ? false : { opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.04, margin: "0px 0px -4% 0px" }}
    transition={{ duration: reduce ? 0 : 0.38, delay: reduce ? 0 : Math.min(delay, 0.12), ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
); };

export default Reveal;
