import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import Button from '../components/Button';
import styles from './Contact.module.css';

const Contact = () => {
    const form = useRef();
    const [status, setStatus] = useState(''); // 'sending', 'success', 'error'

    const sendEmail = (e) => {
        e.preventDefault();
        setStatus('sending');

        // Replace with your actual Service ID, Template ID, and Public Key
        // You can get these from https://dashboard.emailjs.com/
        emailjs.sendForm(
            'service_ohyfswd',
            'template_g0knq5j',
            form.current,
            'KahSnrNHj0mjBG26N'
        )
            .then((result) => {
                console.log(result.text);
                setStatus('success');
                e.target.reset();
            }, (error) => {
                console.log(error.text);
                setStatus('error');
            });
    };

    return (
        <div className={styles.contactContainer}>
            <motion.div
                className={styles.wrapper}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className={styles.info}>
                    <h1 className={styles.title}>Let's Connect</h1>
                    <p className={styles.text}>
                        I'm currently open to new opportunities in Data Analytics and Web Development.
                        Have a project in mind or just want to chat? Send me a message.
                    </p>
                    <a href="mailto:loagomontsho@icloud.com" className={styles.emailLink}>loagomontsho@icloud.com</a>
                </div>

                <form className={styles.form} ref={form} onSubmit={sendEmail}>
                    <div className={styles.inputGroup}>
                        <label htmlFor="user_name" className={styles.label}>Name</label>
                        <input
                            type="text"
                            name="from_name"
                            id="user_name"
                            className={styles.input}
                            required
                            placeholder="Your Name"
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label htmlFor="user_email" className={styles.label}>Email</label>
                        <input
                            type="email"
                            name="from_email"
                            id="user_email"
                            className={styles.input}
                            required
                            placeholder="Your Email"
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label htmlFor="subject" className={styles.label}>Subject</label>
                        <input
                            type="text"
                            name="subject"
                            id="subject"
                            className={styles.input}
                            required
                            placeholder="Topic"
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label htmlFor="message" className={styles.label}>Message</label>
                        <textarea
                            name="message"
                            id="message"
                            className={styles.textarea}
                            required
                            placeholder="Your message..."
                        />
                    </div>

                    <Button type="submit">
                        {status === 'sending' ? 'Sending...' : 'Send Message'}
                    </Button>

                    {status === 'success' && (
                        <p style={{ color: '#4ade80', marginTop: '1rem' }}>Message sent successfully!</p>
                    )}
                    {status === 'error' && (
                        <p style={{ color: '#f87171', marginTop: '1rem' }}>Failed to send message. Please try again.</p>
                    )}
                </form>
            </motion.div>
        </div>
    );
};

export default Contact;
