import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Button.module.css';

const Button = ({ children, onClick, variant = 'primary', href }) => {
    const className = `${styles.button} ${styles[variant]}`;

    if (href) {
        if (href.startsWith('/')) {
            return (
                <Link to={href} className={className}>
                    {children}
                </Link>
            );
        }
        return (
            <a href={href} className={className} target="_blank" rel="noopener noreferrer">
                {children}
            </a>
        );
    }

    return (
        <button className={className} onClick={onClick}>
            {children}
        </button>
    );
};

export default Button;
