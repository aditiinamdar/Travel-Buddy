'use client';

import Image from "next/image";
import { motion } from "framer-motion";

type ButtonProps = {
  type: 'button' | 'submit';
  title: string;
  icon?: string;
  variant: string;
  full?: boolean;
};

const Button = ({ type, title, icon, variant, full }: ButtonProps) => {
  return (
    <motion.button
      type={type}
      className={`btn ${variant} ${full ? 'btn-full' : ''}`}
      whileHover={{
        scale: 1.05,
        boxShadow: "0 0 20px rgba(16, 185, 129, 0.5)",
      }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2 }}
    >
      {icon && (
        <motion.div whileHover={{ scale: 1.1 }}>
          <Image src={icon} alt={title} width={20} height={20} />
        </motion.div>
      )}
      <span className="btn-text">{title}</span>
    </motion.button>
  );
};

export default Button;
