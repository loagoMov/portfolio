import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './KayaProject.module.css';
import kayaLogo from '../assets/Kaya.png';
import LogoLoop from '../components/LogoLoop';
import { SiHtml5, SiCss3, SiJavascript, SiFirebase } from 'react-icons/si';

const techLogos = [
    { node: <SiHtml5 />, title: "HTML5", href: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
    { node: <SiCss3 />, title: "CSS3", href: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
    { node: <SiJavascript />, title: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
    { node: <SiFirebase />, title: "Firebase", href: "https://firebase.google.com/" },
];

const KayaProject = () => {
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
                <img src={kayaLogo} alt="Kaya Logo" className={styles.logo} />
                <h1 className={styles.title}>Kaya — Project Explanation</h1>
                <p className={styles.subtitle}>
                    A multi-page authentication-driven web application designed as the front-end structure for a future SaaS-style platform.
                </p>
            </motion.div>

            <motion.div
                className={styles.section}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                <h2 className={styles.sectionTitle}>Core Idea</h2>
                <p className={styles.text}>
                    Kaya’s job is to simulate the flow a user takes when signing up for an online service. It’s the front-end shell of a real SaaS platform, built to eventually integrate with Firebase Authentication and Firestore.
                </p>
                <ul className={styles.list}>
                    <li className={styles.listItem}><strong>Land on the home page</strong> – View product or pricing.</li>
                    <li className={styles.listItem}><strong>Create an account</strong> – Structured signup flow.</li>
                    <li className={styles.listItem}><strong>Log in</strong> – Secure login interface.</li>
                    <li className={styles.listItem}><strong>Access dashboard</strong> – Protected user area.</li>
                    <li className={styles.listItem}><strong>Receive support</strong> – Feedback & recovery pages.</li>
                </ul>
            </motion.div>

            <motion.div
                className={styles.section}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
            >
                <h2 className={styles.sectionTitle}>The Pages</h2>
                <ul className={styles.list}>
                    <li className={styles.listItem}><strong>index.html</strong> – The Landing Page. Designed to feel clean, modern, and welcoming.</li>
                    <li className={styles.listItem}><strong>signup.html</strong> – User Registration. Structured for Name, Email, Password, and Confirmation.</li>
                    <li className={styles.listItem}><strong>login.html</strong> – User Login. Mirrors modern SaaS apps with "Forgot Password" and account creation links.</li>
                    <li className={styles.listItem}><strong>account.html</strong> – Dashboard. Protected page displaying user details and settings.</li>
                    <li className={styles.listItem}><strong>pricing.html</strong> – SaaS Pricing Page. Clear tiers (Free, Standard, Premium) for easy comparison.</li>
                    <li className={styles.listItem}><strong>recovery.html</strong> – Password Recovery. Minimal form for password resets.</li>
                    <li className={styles.listItem}><strong>feedback.html</strong> – User Feedback. Allows users to give suggestions and report issues.</li>
                    <li className={styles.listItem}><strong>test.html</strong> – Development Playground. For testing layouts and scripts.</li>
                </ul>
            </motion.div>

            <motion.div
                className={styles.section}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
            >
                <h2 className={styles.sectionTitle}>Design Consultant & Tech Stack</h2>
                <p className={styles.text}>
                    <strong>Design Philosophy:</strong> Simplicity over clutter, clean spacing, friendly typography, and clear CTAs.
                </p>

                <div style={{ marginTop: '2rem', marginBottom: '1rem' }}>
                    <h3 className={styles.sectionTitle} style={{ fontSize: '1.2rem', textAlign: 'center' }}>Technologies Used</h3>
                    <div style={{ padding: '1rem 0', maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}>
                        <LogoLoop
                            logos={techLogos}
                            speed={40}
                            direction="right"
                            logoHeight={40}
                            gap={50}
                            hoverSpeed={0}
                            scaleOnHover
                        />
                    </div>
                </div>

                <p className={styles.text}>
                    <strong>Technology Stack:</strong>
                </p>
                <ul className={styles.list}>
                    <li className={styles.listItem}><strong>HTML5</strong> – Semantic structure</li>
                    <li className={styles.listItem}><strong>CSS3</strong> – Custom layout + modern visuals</li>
                    <li className={styles.listItem}><strong>JavaScript</strong> – Form logic, interaction, validation</li>
                    <li className={styles.listItem}><strong>Firebase</strong> (Planned) – Auth + Firestore integration</li>
                </ul>
            </motion.div>

            <motion.div
                className={styles.section}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
            >
                <h2 className={styles.sectionTitle}>What This Project Demonstrates</h2>
                <p className={styles.text}>
                    For recruiters, this project proves the ability to structure a real SaaS front-end, build multi-page flows with consistent UX, plan for backend integration, and design with intention.
                </p>
            </motion.div>
        </div>
    );
};

export default KayaProject;
