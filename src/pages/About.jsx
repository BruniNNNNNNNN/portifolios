// src/pages/About.jsx
import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import styles from '../styles/main.module.css';

export default function About() {
  return (
    <motion.section
      id="about"
      className={styles.section}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6 }}
    >
      <SectionTitle title="Sobre Mim" />
      <p className={styles.sectionDescription}>
        Olá! Sou Bruno Cremasco, um Estudante de Análise e Desenvolvimento de Sistemas apaixonado por tecnologia e inovação. Meu objetivo é criar soluções eficientes e com uma experiência de usuário impecável. Estou sempre buscando aprender novas ferramentas e técnicas para me manter atualizado com as tendências do mercado.
      </p>
    </motion.section>
  );
}