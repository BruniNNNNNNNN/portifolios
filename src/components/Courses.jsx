// src/components/Courses.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCertificate } from 'react-icons/fa';
import SectionTitle from './SectionTitle';
import styles from '../styles/main.module.css';

const coursesData = [
  { name: 'Análise e Desenvolvimento de Sistemas', institution: 'Unifeob', period: '2025 - Atualmente', type: 'graduation' },
  { name: 'Educação Financeira', institution: 'Fundação Bradesco', hours: '4 horas', year: '2024', type: 'certificate' },
  { name: 'Manutenção Definitiva Informática', institution: 'Hotmart', year: '2024', type: 'certificate' },
  { name: 'Marketing Digital para o Empreendedor', institution: 'Fundação Bradesco', year: '2024', type: 'certificate' },
  { name: 'Técnico de Informática', institution: 'ETEC Vargem Grande do Sul', period: '2023-2024', type: 'technical' },
  { name: 'Ensino Médio com Técnico em Informática para Internet', institution: 'ETEC Vargem Grande do Sul', period: '2022-2024', type: 'technical' },
  { name: 'HTML5', institution: 'Curso em Vídeo', hours: '40 horas', year: '2022', type: 'certificate' },
  { name: 'MySQL', institution: 'Curso em Vídeo', hours: '40 horas', year: '2022', type: 'certificate' },
];

const itemVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Courses() {
  return (
    <motion.section
      id="courses"
      className={styles.section}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <SectionTitle title="Cursos e Certificações" />
      <motion.div
        className={styles.coursesList}
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.1,
            },
          },
        }}
      >
        {coursesData.map((course, index) => (
          <motion.div
            key={index}
            className={styles.courseListItem}
            variants={itemVariants}
          >
            <div className={styles.courseIcon}>
                {course.type === 'graduation' ? <FaGraduationCap /> : <FaCertificate />}
            </div>
            <div className={styles.courseContent}>
              <h3 className={styles.courseTitle}>{course.name}</h3>
              <p className={styles.courseInstitution}>{course.institution}</p>
              <p className={styles.courseDetails}>
                {course.period || course.year}
                {course.hours && ` - ${course.hours}`}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}