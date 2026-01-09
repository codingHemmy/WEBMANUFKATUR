import React from 'react';
import { motion } from 'framer-motion';
import styles from './WorkSection.module.css';

const Project = ({ title, category, year, image, index }) => {
    return (
        <motion.div
            className={styles.project}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6 }}
        >
            <div className={styles.projectInfo}>
                <div className={styles.meta}>
                    <span>{category}</span>
                    <span>—</span>
                    <span>{year}</span>
                </div>
                <h3 className={styles.projectName}>{title}</h3>
                <p className={styles.projectDescription}>
                    Engineered a comprehensive digital ecosystem, focusing on high-availability architecture and seamless user onboarding flows.
                </p>
                <div className={styles.projectTags}>
                    <span className={styles.tag}>React</span>
                    <span className={styles.tag}>TypeScript</span>
                    <span className={styles.tag}>Node.js</span>
                </div>
            </div>
            <div className={styles.imageWrapper}>
                <img src={image} alt={title} className={styles.projectImage} />
            </div>
        </motion.div>
    );
};

const WorkSection = () => {
    const projects = [
        { title: "Aeravia Systems", category: "Fintech Infrastructure", year: "2024", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2670&auto=format&fit=crop" },
        { title: "Lumina Architects", category: "Real Estate", year: "2023", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2669&auto=format&fit=crop" },
        { title: "Vortex Automotive", category: "Industrial IoT", year: "2024", image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2670&auto=format&fit=crop" }
    ];

    return (
        <section id="work" className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Selected Case Studies</h2>
                    <span className={styles.subtitle}>Index 001—003</span>
                </div>

                <div className={styles.projectList}>
                    {projects.map((project, index) => (
                        <Project key={index} {...project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WorkSection;
