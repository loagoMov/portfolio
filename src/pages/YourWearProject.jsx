import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './YourWearProject.module.css';
import ywLogo from '../assets/New-YW-BG.png';
import { FaGithub, FaReact, FaExternalLinkAlt } from 'react-icons/fa';
import { SiFirebase, SiTailwindcss, SiJavascript, SiHtml5, SiCss3 } from 'react-icons/si';
import LogoLoop from '../components/LogoLoop';

const techLogos = [
    { node: <FaReact />, title: "React", href: "https://react.dev/" },
    { node: <SiFirebase />, title: "Firestore", href: "https://firebase.google.com/" },
    { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com/" },
    { node: <SiJavascript />, title: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
    { node: <SiHtml5 />, title: "HTML5", href: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
    { node: <SiCss3 />, title: "CSS3", href: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
];

const YourWearProject = () => {
    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className={styles.container}>
            <motion.div
                className={styles.header}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <img src={ywLogo} alt="YourWear Logo" className={styles.logo} />
                <h1 className={styles.title}>YourWear — Project Overview</h1>
                <p className={styles.subtitle}>
                    A static web application tailored for a fashion brand, focusing on uniqueness and individual expression in Botswana's fashion culture.
                </p>
            </motion.div>

            <motion.div
                className={styles.section}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                <h2 className={styles.sectionTitle}>About the Project</h2>
                <p className={styles.text}>
                    YourWear is a static web application built to represent a clothing brand / fashion store concept. It’s composed of HTML, CSS, JavaScript, and image assets that together form the front-end of a small e-commerce or brand showcase site.
                </p>
                <p className={styles.text}>
                    The project emphasizes uniqueness, individual expression, and quality fashion creation, designed specifically for the context of Botswana fashion culture.
                </p>
            </motion.div>

            <motion.div
                className={styles.section}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
            >
                <h2 className={styles.sectionTitle}>Project Structure</h2>
                <p className={styles.text}>The repository includes the following key components:</p>
                <ul className={styles.list}>
                    <li className={styles.listItem}><strong>index.html</strong> – Main landing/home page of the clothing brand.</li>
                    <li className={styles.listItem}><strong>products.html</strong> – Displays product listings.</li>
                    <li className={styles.listItem}><strong>about.html</strong> – Brand philosophy, mission & vision statement.</li>
                    <li className={styles.listItem}><strong>contact.html</strong> – Contact form or information for users to reach the business.</li>
                    <li className={styles.listItem}><strong>checkout.html</strong> – Placeholder for purchase checkout functionality.</li>
                    <li className={styles.listItem}><strong>customer-center.html</strong> – User support or account dashboard page.</li>
                    <li className={styles.listItem}><strong>login.html + account.html</strong> – Pages for user membership flows.</li>
                    <li className={styles.listItem}><strong>respect.html, dream.html, optimism.html</strong> – Themed brand or campaign pages.</li>
                </ul>
            </motion.div>

            <motion.div
                className={styles.section}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
            >
                <h2 className={styles.sectionTitle}>Technical Details</h2>
                <p className={styles.text}>
                    The project utilizes pure CSS for design and layout control, ensuring a custom look. JavaScript files handle interactions and logic, such as the login flow.
                </p>
                <p className={styles.text}>
                    Files like <code>firebase-config.js</code> and <code>firebase-db.js</code> indicate that Firebase was integrated (or planned) to handle backend features such as authentication and database storage.
                </p>

                <div style={{ marginTop: '3rem' }}>
                    <h3 className={styles.sectionTitle} style={{ fontSize: '1.2rem', textAlign: 'center' }}>Tech Stack</h3>
                    <div style={{ padding: '1rem 0', maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}>
                        <LogoLoop
                            logos={techLogos}
                            speed={40}
                            direction="left"
                            logoHeight={40}
                            gap={50}
                            hoverSpeed={0}
                            scaleOnHover
                        />
                    </div>
                </div>
            </motion.div>

            <motion.div
                className={styles.buttonContainer}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
            >
                <a href="https://github.com/bida24-067/YourWear" target="_blank" rel="noopener noreferrer" className={styles.linkButton}>
                    <FaGithub /> View Repository
                </a>
                <a href="https://bida24-067.github.io/YourWear" target="_blank" rel="noopener noreferrer" className={styles.linkButton}>
                    <FaExternalLinkAlt /> Live Website
                </a>
            </motion.div>
        </div>
    );
};

export default YourWearProject;
