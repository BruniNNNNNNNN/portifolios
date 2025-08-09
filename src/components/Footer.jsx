// src/components/Footer.jsx
import React from 'react';
import styles from '../styles/main.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>&copy; {new Date().getFullYear()} Bruno Cremasco. Todos os direitos reservados.</p>
    </footer>
  );
}