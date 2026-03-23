'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

interface Testimonial {
  name: string;
  role: string;
  image: string;
  text: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    name: 'Sarah Johnson',
    role: 'Adventure Seeker',
    image: '😊',
    text: 'Travelly made planning my dream vacation so easy! The curated packages and recommendations were exactly what I needed.',
    rating: 5,
  },
  {
    name: 'Marco Chen',
    role: 'Digital Nomad',
    image: '😄',
    text: 'As someone who travels constantly, Travelly has become my go-to app. The interface is sleek and the destinations are always updated.',
    rating: 5,
  },
  {
    name: 'Emma Wilson',
    role: 'Family Traveler',
    image: '🥰',
    text: 'Found amazing family-friendly packages that saved us so much time researching. Highly recommended!',
    rating: 5,
  },
  {
    name: 'James Lee',
    role: 'Budget Backpacker',
    image: '😎',
    text: 'Great deals and the ability to filter by budget made it perfect for my backpacking trip across Asia.',
    rating: 4,
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const next = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
    setAutoPlay(false);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setAutoPlay(false);
  };

  const slideVariants = {
    enter: { opacity: 0, x: 100 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -100 },
  };

  return (
    <section className="testimonials-section">
      <motion.h2
        className="testimonials-heading"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        What Travelers Say
      </motion.h2>

      <div className="testimonials-container">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            className="testimonial-card"
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5 }}
          >
            <div className="testimonial-content">
              <div className="testimonial-header">
                <span className="testimonial-avatar">{testimonials[current].image}</span>
                <div className="testimonial-info">
                  <h3 className="testimonial-name">{testimonials[current].name}</h3>
                  <p className="testimonial-role">{testimonials[current].role}</p>
                </div>
              </div>

              <div className="testimonial-stars">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
              </div>

              <p className="testimonial-text">"{testimonials[current].text}"</p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="carousel-controls">
          <button onClick={prev} className="carousel-btn">
            ← Prev
          </button>
          <div className="carousel-dots">
            {testimonials.map((_, idx) => (
              <motion.button
                key={idx}
                className={`dot ${idx === current ? 'active' : ''}`}
                onClick={() => {
                  setCurrent(idx);
                  setAutoPlay(false);
                }}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </div>
          <button onClick={next} className="carousel-btn">
            Next →
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
