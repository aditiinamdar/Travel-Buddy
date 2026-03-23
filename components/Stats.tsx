'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface StatItem {
  number: number;
  suffix: string;
  label: string;
  icon: string;
}

const stats: StatItem[] = [
  { number: 100, suffix: 'K+', label: 'Happy Travelers', icon: '✈️' },
  { number: 50, suffix: '+', label: 'Destinations', icon: '🌍' },
  { number: 98, suffix: '%', label: 'Satisfaction', icon: '⭐' },
  { number: 15, suffix: 'K+', label: 'Reviews', icon: '💬' },
];

const Counter = ({ from, to, suffix }: { from: number; to: number; suffix: string }) => {
  const [count, setCount] = useState(from);

  useEffect(() => {
    let start = from;
    const increment = (to - from) / 30;
    const timer = setInterval(() => {
      start += increment;
      if (start >= to) {
        setCount(to);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 50);
    return () => clearInterval(timer);
  }, [from, to]);

  return <span>{count}{suffix}</span>;
};

const Stats = () => {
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
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="stats-section">
      <motion.div
        className="stats-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            className="stat-card"
            variants={itemVariants}
            whileHover={{
              scale: 1.05,
              boxShadow: '0 20px 40px rgba(16, 185, 129, 0.2)',
            }}
          >
            <div className="stat-icon">{stat.icon}</div>
            <motion.div className="stat-number">
              <Counter from={0} to={stat.number} suffix={stat.suffix} />
            </motion.div>
            <p className="stat-label">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Stats;
