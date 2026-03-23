'use client';

import { motion } from "framer-motion";

const Footer = () => {
  return (
    <section id="contact" className="footer">
      <motion.h2
        className="footer-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Ready for unforgettable travel?
      </motion.h2>
      <motion.button
        className="footer-button"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        whileHover={{
          scale: 1.05,
          boxShadow: "0 0 30px rgba(16, 185, 129, 0.6)",
        }}
        whileTap={{ scale: 0.95 }}
        viewport={{ once: true }}
      >
        Contact Us
      </motion.button>
    </section>
  );
};

export default Footer;
