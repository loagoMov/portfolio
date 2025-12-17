
import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaDatabase, FaChartBar, FaChartLine, FaReact } from 'react-icons/fa';
import { SiFirebase, SiTableau, SiFlutter, SiAstro } from 'react-icons/si';
import Button from '../components/Button';
import { profile } from '../data/profile';
import styles from './Home.module.css';

import LogoLoop from '../components/LogoLoop';

const techLogos = [
    { node: <FaChartBar />, title: "Power BI", href: "https://powerbi.microsoft.com/" },
    { node: <FaDatabase />, title: "Access", href: "https://www.microsoft.com/en-us/microsoft-365/access" },
    { node: <SiFirebase />, title: "Firestore", href: "https://firebase.google.com/" },
    { node: <FaReact />, title: "React", href: "https://react.dev/" },
    { node: <SiAstro />, title: "Astro", href: "https://astro.build/" },
    { node: <SiFlutter />, title: "Flutter", href: "https://flutter.dev/" },
    { node: <FaChartLine />, title: "Analytics", href: "https://en.wikipedia.org/wiki/Data_analysis" },
    { node: <FaDatabase />, title: "SQL", href: "https://en.wikipedia.org/wiki/SQL" },
];

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="container">
            {/* Hero Section */}
            <section className={styles.hero}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className={styles.profileImageContainer}
                >
                    <img src={profile.image} alt={profile.name} className={styles.profileImage} />
                </motion.div>

                <motion.h1
                    className={styles.heroTitle}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    {profile.name} <br />
                    .Mov <br />
                    <span className="gradient-text">Business Intelligence & Data Analytics</span>
                </motion.h1>

                <motion.p
                    className={styles.heroSubtitle}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                >
                    Transforming raw data into clear insights and building intuitive digital tools.
                    Specializing in Power BI, Firestore, and modern web development.
                </motion.p>

                <motion.div
                    className={styles.ctaGroup}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                >
                    <Button onClick={() => navigate('/portfolio')}>View Portfolio</Button>
                    <Button variant="outline" href="/resume.pdf">Download Resume</Button>
                </motion.div>
            </section>

            {/* Skills Section with LogoLoop */}
            <section className={styles.skillsSection} style={{ padding: '0 0 5rem 0', overflow: 'hidden' }}>
                <h2 className={styles.skillsTitle}>Technologies I Work With</h2>
                <div style={{ padding: '2rem 0', maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}>
                    <LogoLoop
                        logos={techLogos}
                        speed={50}
                        direction="left"
                        logoHeight={48}
                        gap={60}
                        hoverSpeed={0}
                        scaleOnHover
                        fadeOut={true}
                        fadeOutColor="var(--bg-primary)"
                    />
                </div>
            </section>

            {/* What I Do Section */}
            <section className="section">
                <h2 className={styles.skillsTitle}>What I Do</h2>
                <div className={styles.whatIDo}>
                    <DoCard
                        title="Data Analytics"
                        text="Cleaning complex datasets and building interactive dashboards to drive business decisions."
                    />
                    <DoCard
                        title="Web Development"
                        text="Developing modern, responsive websites and applications using React and modern CSS."
                    />
                    <DoCard
                        title="Business Intelligence"
                        text="Optimizing processes and creating reporting systems to improve operational efficiency."
                    />
                </div>
            </section>
        </div>
    );
};

const SkillIcon = ({ icon, name }) => (
    <motion.div
        className={styles.skillItem}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
    >
        <div className={styles.icon}>{icon}</div>
        <span>{name}</span>
    </motion.div>
);

const DoCard = ({ title, text }) => (
    <motion.div
        className={styles.doCard}
        whileHover={{ y: -5 }}
    >
        <h3 className={styles.doTitle}>{title}</h3>
        <p className={styles.doText}>{text}</p>
    </motion.div>
);

export default Home;
