import { motion } from "framer-motion";

export default function ImageReveal({ src, alt, className = "" }) {
  return (
    <motion.div className={`image-reveal ${className}`} initial={{ clipPath: "inset(12% 12% 12% 12%)" }} whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }} viewport={{ once: true, margin: "-10%" }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
      <motion.img src={src} alt={alt} loading="lazy" whileInView={{ scale: [1.06, 1] }} viewport={{ once: true }} transition={{ duration: 1.2 }} />
    </motion.div>
  );
}
