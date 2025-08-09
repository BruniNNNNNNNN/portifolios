// src/components/Skills.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaHtml5, FaCss3, FaJs, FaReact, FaBootstrap } from 'react-icons/fa';
import { IoLogoNodejs, IoHardwareChipOutline } from "react-icons/io5";
import { SiMysql, SiCoreldraw } from "react-icons/si";
import SectionTitle from './SectionTitle';
import styles from '../styles/main.module.css';

const skillsData = [
  { name: 'HTML5', icon: <FaHtml5 /> },
  { name: 'CSS3', icon: <FaCss3 /> },
  { name: 'JavaScript', icon: <FaJs /> },
  { name: 'React', icon: <FaReact /> },
  { name: 'Bootstrap', icon: <FaBootstrap /> },
  { name: 'Node.js', icon: <IoLogoNodejs /> },
  { name: 'MySQL', icon: <SiMysql /> },
  { name: 'CorelDRAW', icon: <SiCoreldraw /> },
  { name: 'Hardware', icon: <IoHardwareChipOutline /> },
];

const skillVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
};

export default function Skills() {
  return (
    <motion.section
      id="skills"
      className={styles.section}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      <SectionTitle title="Habilidades" />
      <motion.div
        className={styles.skillsGrid}
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.1,
            },
          },
        }}
      >
        {skillsData.map((skill, index) => (
          <motion.div
            key={index}
            className={styles.skillCard}
            variants={skillVariants}
            whileHover={{ scale: 1.1, y: -10, boxShadow: "0 10px 30px var(--card-shadow)" }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <div className={styles.skillIconWrapper}>{skill.icon}</div>
            <p className={styles.skillCardName}>{skill.name}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}