// src/pages/Projects.jsx
import React from 'react';
import { motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';
import SectionTitle from '../components/SectionTitle';
import styles from '../styles/main.module.css';

const projectsData = [
  {
    title: "Bolso Inteligente",
    description: "Um aplicativo web para gestão financeira pessoal, permitindo que o usuário organize suas receitas e despesas de forma simples e intuitiva. Desenvolvido com HTML, CSS e JavaScript puro.",
    image: "/bolsointeligente.png",     
    link: "https://bolsointeligente.netlify.app",
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

export default function Projects() {
  return (
    <motion.section
      id="projects"
      className={styles.section}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
    >
      <SectionTitle title="Meus Projetos" />
      <p className={styles.sectionDescription}>
        Confira alguns dos trabalhos que desenvolvi, explorando diferentes tecnologias e desafios.
      </p>

      <div className={styles.projectsGrid}>
        {projectsData.map((project, index) => (
          <motion.a 
            key={index} 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.projectCardLink}
            variants={{ hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
          >
            <ProjectCard
              title={project.title}
              description={project.description}
              image={project.image}
            />
          </motion.a>
        ))}
      </div>
    </motion.section>
  );
}