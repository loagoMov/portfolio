import React from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import styles from './About.module.css';

const About = () => {
    return (
        <div className={styles.aboutContainer}>
            <header className={styles.header}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={styles.profileImageContainer}
                >
                    <img src={profile.image} alt={profile.name} className={styles.profileImage} />
                </motion.div>

                <motion.h1
                    className={styles.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    About Me
                </motion.h1>
                <p className={styles.subtitle}>{profile.title}</p>
            </header>

            <div className={styles.contentGrid}>
                {/* Left Column: Bio & Info */}
                <motion.div
                    className={styles.leftCol}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <section className={styles.bioSection}>
                        <h2 className={styles.sectionTitle}>Biography</h2>
                        <p>{profile.bio}</p>
                    </section>

                    <section className={styles.bioSection}>
                        <h2 className={styles.sectionTitle}>Soft Skills</h2>
                        <div className={styles.skillsList}>
                            {profile.skills.soft.map((skill, index) => (
                                <span key={index} className={styles.skillTag}>{skill}</span>
                            ))}
                        </div>
                    </section>
                </motion.div>

                {/* Right Column: Education, Certs, Hard Skills */}
                <motion.div
                    className={styles.rightCol}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <section className={styles.education}>
                        <h2 className={styles.sectionTitle}>Education</h2>
                        {profile.education.map((edu, index) => (
                            <div key={index} className={styles.eduItem}>
                                <h3 className={styles.itemTitle}>{edu.degree}</h3>
                                <h4 className={styles.itemSchool}>{edu.school}</h4>
                                <span className={styles.itemYear}>{edu.year}</span>
                            </div>
                        ))}
                    </section>

                    <section className={styles.certs}>
                        <h2 className={styles.sectionTitle}>Certifications</h2>
                        <div className={styles.infoList}>
                            {profile.certifications.map((cert, index) => (
                                <div key={index} className={styles.infoItem}>
                                    <span className={styles.value}>{cert.title}</span>
                                    {cert.issuer !== "N/A" && <span className={styles.year}>{cert.issuer}</span>}
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className={styles.sectionTitle}>Hard Skills & Tools</h2>
                        <div className={styles.skillsList}>
                            {profile.skills.hard.map((skill, index) => (
                                <span key={`hard-${index}`} className={styles.skillTag}>{skill}</span>
                            ))}
                            {profile.tools.map((tool, index) => (
                                <span key={`tool-${index}`} className={styles.skillTag} style={{ border: '1px solid var(--accent-primary)', color: 'var(--text-primary)' }}>{tool}</span>
                            ))}
                        </div>
                    </section>

                </motion.div>
            </div>
        </div>
    );
};

export default About;
