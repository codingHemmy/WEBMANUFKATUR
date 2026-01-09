import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.content}`}>
                <div className={styles.top}>
                    <h2 className={styles.cta}>
                        Ready to <br />
                        <span className={styles.accent}>Scale Up?</span>
                    </h2>

                    <div className={styles.contactInfo}>
                        <p>Berlin, Germany</p>
                        <p>hello@webmanufkatur.com</p>
                        <p>+49 (0) 30 1234 5678</p>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <div className={styles.links}>
                        <a href="#" className={styles.link}>Legal</a>
                        <a href="#" className={styles.link}>Privacy</a>
                        <a href="#" className={styles.link}>Imprint</a>
                    </div>

                    <div>
                        © 2024 Webmanufkatur GmbH.
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
