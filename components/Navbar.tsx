'use client';

import { useEffect, useState } from 'react';
import { NAV_LINKS } from '@/constants';
import Link from 'next/link';
import Image from 'next/image';
import Button from './Button';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

 
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const menuVariants = {
    hidden: {
      opacity: 0,
      x: 100,
      transition: { duration: 0.3 },
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3 },
    },
  };

  const linkVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.3,
      },
    }),
  };

  return (
    <nav
      className={`navbar ${
        scrolled ? 'navbar-solid' : 'navbar-transparent'
      } fixed top-0 left-0 w-full z-50`}
    >
      <div className="navbar-inner px-4 md:px-8 lg:px-12">
        
        <motion.div
          className="font-bold text-lg mr-6 text-transparent bg-clip-text bg-linear-to-r from-green-400 to-green-600"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          Travelly
        </motion.div>

        
        <motion.ul className="navbar-links hidden lg:flex gap-15">
          {NAV_LINKS.map((link, i) => (
            <motion.li
              key={link.key}
              custom={i}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
            >
              <Link href={link.href} className="nav-link">
                {link.label}
              </Link>
            </motion.li>
          ))}
        </motion.ul>

        
        <motion.div
          className="hidden lg:block"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Button
            type="button"
            title="Login"
            icon="/user.svg"
            variant="btn-dark-green"
          />
        </motion.div>

        
        <motion.button
          className="lg:hidden text-gray-300"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Image src="/menu.svg" alt="menu" width={32} height={32} />
        </motion.button>
      </div>

      
      <AnimatePresence>
        {menuOpen && (
          <>
            
            <motion.div
              className="fixed inset-0 bg-black/40 z-40"
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            />

            
            <motion.div
              className="fixed top-20 right-4 w-50 bg-gray-900 border border-green-600/30 rounded-xl shadow-xl z-50 p-6 lg:hidden"
              variants={menuVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              <motion.ul className="flex flex-col gap-5">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.key}
                    custom={i}
                    variants={linkVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="text-gray-300 font-medium hover:text-green-400 transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div
                className="mt-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.3 } }}
              >
                <Button
                  type="button"
                  title="Login"
                  icon="/user.svg"
                  variant="btn-dark-green"
                />
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
