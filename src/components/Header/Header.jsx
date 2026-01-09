import React from 'react';
import { motion } from 'framer-motion';
import styles from './Header.module.css';

const Header = () => {
    return (
        <motion.header
            className={styles.header}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
            <a href="#" className={styles.logo} style={{ fontFamily: 'var(--font-brand)', fontWeight: 500, letterSpacing: '0.05em' }}>
                WEBMANUFKATUR
            </a>

            <nav className={styles.nav}>
                <a href="#work" className={styles.navLink}>Projects</a>
                <a href="#services" className={styles.navLink}>Solutions</a>
                <a href="#about" className={styles.navLink}>Firm</a>
                <button className={styles.ctaButton}>Contact</button>
            </nav>
        </motion.header>
    );
};

export default Header;
