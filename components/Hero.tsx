'use client';

import Image from "next/image";
import { motion } from "framer-motion";

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section id="home" className="hero-section relative" style={{ backgroundImage: "url('/pietro-de-grandi-T7K4aEPoGGk-unsplash.jpg')" }}>
      <div className="hero-overlay"></div>
      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 className="hero-title" variants={itemVariants}>
          Journey to Explore the World
        </motion.h1>
        <motion.p className="hero-subtitle" variants={itemVariants}>
          Find your next adventure today.
        </motion.p>
        <motion.button
          className="hero-button"
          variants={itemVariants}
          whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(16, 185, 129, 0.6)" }}
          whileTap={{ scale: 0.95 }}
        >
          Discover More
        </motion.button>
      </motion.div>
    </section>
  );
};

export default Hero;

