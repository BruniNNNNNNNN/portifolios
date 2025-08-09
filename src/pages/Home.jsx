// src/pages/Home.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import styles from '../styles/main.module.css';

// A imagem agora está referenciada na pasta 'public'
const profileImg = "/brunocremasco.jpg"; 

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 100 },
  },
};

export default function Home() {
  return (
    <motion.section
      id="home"
      className={styles.heroSection}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <motion.div variants={itemVariants}>
        <motion.img
          src={profileImg}
          alt="Bruno Cremasco"
          className={styles.profileImg}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 150,
            delay: 0.5,
          }}
        />
      </motion.div>
      <motion.h1 variants={itemVariants} className={styles.heroTitle}>
        Olá, eu sou o Bruno Cremasco! 
      </motion.h1>
      <motion.p variants={itemVariants} className={styles.heroSubtitle}>
        Estudante / Desenvolvedor Front-end | Transformando ideias em experiências digitais interativas.
      </motion.p>
      <motion.div variants={itemVariants}>
        <Link 
          to="about" 
          spy={true} 
          smooth={true} 
          duration={500}
          className={styles.ctaButton}
        >
          Saiba Mais
        </Link>
      </motion.div>
    </motion.section>
  );
}