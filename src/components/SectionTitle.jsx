// src/components/SectionTitle.jsx
import React from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/main.module.css';

const titleVariants = {
  hidden: { y: -20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5 },
  },
};

export default function SectionTitle({ title }) {
  return (
    <motion.h2
      className={styles.sectionTitle}
      variants={titleVariants}
    >
      {title}
    </motion.h2>
  );
}

