// src/components/ProjectCard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import styles from '../styles/main.module.css';

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    },
  },
};

export default function ProjectCard({ title, description, image }) {
  return (
    <motion.div
      className={styles.projectCard}
      variants={cardVariants}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <img src={image} alt={title} className={styles.projectImage} />
      <div className={styles.projectContent}>
        <h3 className={styles.projectTitle}>{title}</h3>
        <p className={styles.projectDescription}>{description}</p>
      </div>
    </motion.div>
  );
}