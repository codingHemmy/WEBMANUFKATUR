import React from 'react';
import { motion } from 'framer-motion';
import styles from './Hero.module.css';

const Hero = () => {
    return (
        <section className={`container ${styles.hero}`}>
            <div className={styles.content}>
                <motion.div
                    className={styles.label}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                >
                    <span className={styles.indicator}></span>
                    <span className="uppercase-label">System Status: Online</span>
                </motion.div>

                {/* Massive Brand Title */}
                <h1 className={styles.brandTitle} style={{
                    fontFamily: 'var(--font-brand)',
                    fontWeight: 900,
                    letterSpacing: '0.05em',
                    fontSize: 'clamp(2rem, 6vw, 6rem)',
                    lineHeight: 1,
                    textAlign: 'center',
                    marginBottom: '2rem',
                    color: 'var(--text-main)',
                    textTransform: 'uppercase'
                }}>
                    <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1, ease: "easeOut" }}>
                        WEBMANUFKATUR
                    </motion.div>
                </h1>

                {/* Secondary Sub-headline */}
                <div className={styles.subHeadline} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                    <h2 className={styles.headline} style={{
                        fontSize: '0.9rem',
                        margin: 0,
                        opacity: 0.6,
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                        fontFamily: 'var(--font-body)',
                        fontWeight: 400
                    }}>
                        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.3 }}>Engineering Digital Excellence.</motion.span>
                    </h2>
                </div>
            </div>

            <div className={styles.scrollIndicator}>
                <div className={styles.line}></div>
                Scroll
            </div>
        </section>
    );
};

export default Hero;
