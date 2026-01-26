import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';
import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.socials}>
                <a href="https://github.com/loagoMov" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}>
                    <FaGithub />
                </a>
                <a href="https://linkedin.com/in/loagomov" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}>
                    <FaLinkedin />
                </a>
                <a href="https://twitter.com/mov" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}>
                    <FaTwitter />
                </a>
                <a href="mailto:loagomontsho@icloud.com" className={styles.socialIcon}>
                    <FaEnvelope />
                </a>
            </div>
            <p className={styles.copy}>
                &copy; {new Date().getFullYear()} Mov. All rights reserved. Built with React.
            </p>
        </footer>
    );
};

export default Footer;
