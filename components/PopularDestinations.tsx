'use client';

import Image from "next/image";
import { LOCATIONS } from "@/constants";
import { motion } from "framer-motion";
import { useState } from "react";

const PopularDestinations = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLocations = LOCATIONS.filter((loc) =>
    loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (loc.description && loc.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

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
    <section id="popular-destinations" className="locations-page">
      <motion.h2
        className="locations-heading"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Popular Destinations
      </motion.h2>

      <motion.div
        className="search-container"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <input
          type="text"
          placeholder="🔍 Search destinations..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="search-clear"
          >
            ✕
          </button>
        )}
      </motion.div>

      {filteredLocations.length === 0 ? (
        <motion.div
          className="no-results"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <p>No destinations found matching "{searchQuery}"</p>
        </motion.div>
      ) : (
        <motion.div
          className="locations-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {filteredLocations.map((loc) => (
            <motion.div
              key={loc.key}
              className="location-card group"
              variants={itemVariants}
              whileHover={{
                y: -8,
                transition: { duration: 0.2 },
              }}
            >
              {loc.image && (
                <div className="location-image overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full"
                  >
                    <Image src={loc.image} alt={loc.name} fill className="object-cover" />
                  </motion.div>
                </div>
              )}
              <div className="p-4">
                <h3 className="location-title">{loc.name}</h3>
                {loc.description && <p className="location-desc">{loc.description}</p>}
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </section>
  );
};

export default PopularDestinations;
