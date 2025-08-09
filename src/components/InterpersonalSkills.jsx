// src/components/InterpersonalSkills.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { IoIosPeople, IoIosChatbubbles, IoIosBulb, IoIosStar, IoIosHand } from 'react-icons/io';
import SectionTitle from './SectionTitle';
import styles from '../styles/main.module.css';

const interpersonalSkillsData = [
  { name: 'Trabalho em Equipe', icon: <IoIosPeople /> },
  { name: 'Comunicação', icon: <IoIosChatbubbles /> },
  { name: 'Proatividade', icon: <IoIosBulb /> },
  { name: 'Resiliência', icon: <IoIosStar /> },
  { name: 'Colaboração', icon: <IoIosHand /> },
];

const skillVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
};

export default function InterpersonalSkills() {
  return (
    <motion.section
      id="interpersonal-skills"
      className={styles.section}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      <SectionTitle title="Habilidades Interpessoais" />
      <motion.div
        className={styles.interpersonalSkillsGrid}
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.1,
            },
          },
        }}
      >
        {interpersonalSkillsData.map((skill, index) => (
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