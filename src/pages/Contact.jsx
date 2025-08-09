// src/pages/Contact.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa'; // Importando o ícone do WhatsApp
import styles from '../styles/main.module.css';
import SectionTitle from '../components/SectionTitle';

// Variantes de animação
const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.2,
      duration: 0.6,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Contact() {
  const whatsappLink = "https://wa.me/5519995387066?text=Ol%C3%A1%2C%20Bruno%20Cremasco!%20Visitei%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20saber%20mais%20sobre%20o%20seu%20trabalho.";

  return (
    <motion.section
      id="contact"
      className={styles.section}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
    >
      <SectionTitle title="Entre em Contato" />
      
      <motion.p className={styles.sectionDescription} variants={itemVariants}>
        Se você tem um projeto em mente, uma oportunidade de trabalho ou apenas quer trocar uma ideia sobre desenvolvimento, podemos conversar pelo WhatsApp!
      </motion.p>

      <motion.a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.whatsappButton} // Nova classe CSS para o botão
        variants={itemVariants}
      >
        <FaWhatsapp className={styles.whatsappIcon} />
        Vamos Conversar!
      </motion.a>
    </motion.section>
  );
}