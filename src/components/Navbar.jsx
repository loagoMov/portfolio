import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import styles from './Navbar.module.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    const toggleMenu = () => setIsOpen(!isOpen);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close menu when route changes
    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <Link to="/" className={styles.logo}>
                Mov<span>.</span>
            </Link>

            <div className={styles.mobileToggle} onClick={toggleMenu}>
                {isOpen ? <FaTimes /> : <FaBars />}
            </div>

            <ul className={`${styles.links} ${isOpen ? styles.open : ''}`}>
                <li>
                    <Link
                        to="/"
                        className={`${styles.link} ${location.pathname === '/' ? styles.active : ''}`}
                    >
                        Home
                    </Link>
                </li>
                <li>
                    <Link
                        to="/about"
                        className={`${styles.link} ${location.pathname === '/about' ? styles.active : ''}`}
                    >
                        About
                    </Link>
                </li>
                <li>
                    <Link
                        to="/portfolio"
                        className={`${styles.link} ${location.pathname === '/portfolio' ? styles.active : ''}`}
                    >
                        Portfolio
                    </Link>
                </li>
                <li>
                    <Link
                        to="/contact"
                        className={`${styles.link} ${location.pathname === '/contact' ? styles.active : ''}`}
                    >
                        Contact
                    </Link>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;
