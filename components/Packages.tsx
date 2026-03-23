'use client';

import { samplePackages } from '@/constants'
import { motion } from 'framer-motion'

const Packages = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="services" className="packages-section">
      <motion.h2
        className="locations-heading"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Our Packages
      </motion.h2>
      <motion.div
        className="locations-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {samplePackages.map((pkg, idx) => (
          <motion.div
            key={idx}
            className="package-card"
            variants={itemVariants}
            whileHover={{
              y: -8,
              boxShadow: "0 20px 40px rgba(16, 185, 129, 0.2)",
              transition: { duration: 0.2 },
            }}
          >
            <h3 className="package-title">{pkg.title}</h3>
            <p className="package-length">{pkg.length}</p>
            <p className="package-price">{pkg.price}</p>
            <p className="package-desc">{pkg.description}</p>
            <motion.button
              className="package-button"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 30px rgba(16, 185, 129, 0.6)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              Book Now
            </motion.button>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Packages;
