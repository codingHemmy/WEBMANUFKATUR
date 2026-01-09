import React from 'react';
import { motion } from 'framer-motion';
import styles from './BentoGrid.module.css';

const Card = ({ title, id, description, className, delay }) => {
    return (
        <motion.div
            className={`${styles.card} ${className || ''}`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: delay }}
        >
            <div className={styles.cardHeader}>
                <div className={styles.icon}>+</div>
                <span className={styles.cardId}>{id}</span>
            </div>
            <div>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.cardDescription}>{description}</p>
            </div>
        </motion.div>
    );
};

const BentoGrid = () => {
    return (
        <section id="services" className={`container ${styles.section}`}>
            <div className={styles.heading}>Capabilities / 01</div>

            <div className={styles.grid}>
                <Card
                    title="Strategic Architecture"
                    id="SRV-01"
                    description="High-level systems design and scalability planning for enterprise infrastructure."
                    delay={0.1}
                    className={styles.span2}
                />
                <Card
                    title="Interface Engineering"
                    id="SRV-02"
                    description="Precision UI implementation using React ecosystems."
                    delay={0.2}
                />
                <Card
                    title="Backend Synthesis"
                    id="SRV-03"
                    description="Robust API development and database optimization."
                    delay={0.3}
                    className={styles.spanRow2}
                />
                <Card
                    title="Brand Identity"
                    id="SRV-04"
                    description="Visual systems for international market presence."
                    delay={0.4}
                />
                <Card
                    title="Motion Systems"
                    id="SRV-05"
                    description="Interaction design for enhanced user feedback loops."
                    delay={0.5}
                />
            </div>
        </section>
    );
};

export default BentoGrid;
