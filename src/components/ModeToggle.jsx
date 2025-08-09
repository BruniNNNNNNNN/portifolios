// src/components/ModeToggle.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaSun, FaMoon } from 'react-icons/fa';
import styles from '../styles/main.module.css';

export default function ModeToggle({ toggleDarkMode, isDarkMode }) {
  return (
    <motion.button
      onClick={toggleDarkMode}
      className={styles.modeToggleButton}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label="Toggle dark and light mode"
    >
      {isDarkMode ? <FaSun /> : <FaMoon />}
    </motion.button>
  );
}