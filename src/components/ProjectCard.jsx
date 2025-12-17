import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import styles from './ProjectCard.module.css';

const ProjectCard = ({ project }) => {
    const { title, description, tools, image, link } = project;

    return (
        <motion.div
            className={styles.card}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            <div className={styles.imageContainer}>
                {image ? (
                    <img src={image} alt={title} className={styles.image} />
                ) : (
                    <div style={{ width: '100%', height: '100%', background: 'linear-gradient(45deg, #1e1e1e, #333)' }} />
                )}
            </div>

            <div className={styles.content}>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.description}>{description}</p>

                <div className={styles.tags}>
                    {tools.map((tool, index) => (
                        <span key={index} className={styles.tag}>{tool}</span>
                    ))}
                </div>

                <div className={styles.actions}>
                    <Button href={link} variant="outline">View Project</Button>
                </div>
            </div>
        </motion.div>
    );
};

export default ProjectCard;
