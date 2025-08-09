// src/components/SocialIcons.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from 'react-icons/fa';
import styles from '../styles/main.module.css';

export default function SocialIcons() {
  return (
    <motion.div
      initial={{ x: 100 }}
      animate={{ x: 0 }}
      transition={{ type: 'spring', stiffness: 80, damping: 15, delay: 1.5 }}
      className={styles.socialIconsContainer}
    >
      <a href="https://github.com/BruniNNNNNNNN" className={styles.socialIconLink}>
        <FaGithub className={styles.socialIcon} />
      </a>
      <a href="https://www.linkedin.com/in/bruno-cremasco-b6492028a" className={styles.socialIconLink}>
        <FaLinkedin className={styles.socialIcon} />
      </a>
      <a href="https://www.instagram.com/brunocremasco11" className={styles.socialIconLink}>
        <FaInstagram className={styles.socialIcon} />
      </a>
    
    </motion.div>
  );
}