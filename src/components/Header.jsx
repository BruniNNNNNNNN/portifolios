// src/components/Header.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import styles from '../styles/main.module.css';

export default function Header() {
  return (
    <motion.header
      id="header"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 80, damping: 15 }}
      className={styles.header}
    >
      <nav className={styles.navContainer}>
        <Link to="home" spy={true} smooth={true} duration={500} className={styles.navLink} activeClass={styles.active}>
          Início
        </Link>
        <Link to="about" spy={true} smooth={true} duration={500} className={styles.navLink} activeClass={styles.active}>
          Sobre
        </Link>
        <Link to="skills" spy={true} smooth={true} duration={500} className={styles.navLink} activeClass={styles.active}>
          Habilidades
        </Link>
        <Link to="interpersonal-skills" spy={true} smooth={true} duration={500} className={styles.navLink} activeClass={styles.active}>
          Soft Skills
        </Link>
        <Link to="courses" spy={true} smooth={true} duration={500} className={styles.navLink} activeClass={styles.active}>
          Cursos
        </Link>
        <Link to="projects" spy={true} smooth={true} duration={500} className={styles.navLink} activeClass={styles.active}>
          Projetos
        </Link>
        <Link to="contact" spy={true} smooth={true} duration={500} className={styles.navLink} activeClass={styles.active}>
          Contato
        </Link>
      </nav>
    </motion.header>
  );
}