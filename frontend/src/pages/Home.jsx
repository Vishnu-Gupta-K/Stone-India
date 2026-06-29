import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaBatteryFull, FaBolt, FaLeaf, FaMicrochip } from 'react-icons/fa';
import './Home.css';

const Home = () => {
    return (
        <div className="home-container">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-background"></div>
                <div className="container hero-content">
                    <motion.h1
                        initial={{ opacity: 0, y: -30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        Powering the Future <br />
                        with <span className="text-glow">Advanced Energy</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="hero-subtitle"
                    >
                        Stone India Pvt. Ltd. represents the pinnacle of EV battery manufacturing
                        and cutting-edge lithium energy storage solutions.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="hero-buttons"
                    >
                        <Link to="/products" className="btn-primary">Explore Products</Link>
                        <Link to="/contact" className="btn-solid" style={{ marginLeft: '1rem' }}>Request a Quote</Link>
                    </motion.div>
                </div>
            </section>

            {/* Features/Highlights */}
            <section className="features-section container">
                <div className="section-header text-center">
                    <h2>Why Choose Stone India?</h2>
                    <p className="text-muted">Pioneering technologies that set global standards.</p>
                </div>

                <div className="grid-features">
                    <motion.div className="feature-card glass-panel" whileHover={{ y: -10 }}>
                        <FaMicrochip className="feature-icon" />
                        <h3>Advanced Lithium Tech</h3>
                        <p>Our batteries feature state-of-the-art cell chemistry for optimal energy density and longevity.</p>
                    </motion.div>
                    <motion.div className="feature-card glass-panel" whileHover={{ y: -10 }}>
                        <FaBolt className="feature-icon" />
                        <h3>High Performance</h3>
                        <p>Rapid charging capabilities and consistent power output even in extreme conditions.</p>
                    </motion.div>
                    <motion.div className="feature-card glass-panel" whileHover={{ y: -10 }}>
                        <FaLeaf className="feature-icon" />
                        <h3>Sustainable Focus</h3>
                        <p>Commitment to a circular economy with recyclable materials and eco-friendly manufacturing.</p>
                    </motion.div>
                    <motion.div className="feature-card glass-panel" whileHover={{ y: -10 }}>
                        <FaBatteryFull className="feature-icon" />
                        <h3>Scalable Energy Storage</h3>
                        <p>From individual EV packs to massive grid energy storage solutions.</p>
                    </motion.div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container text-center cta-content glass-panel">
                    <h2>Ready to electrify your operation?</h2>
                    <p>Partner with Stone India for industry-leading battery technology and sustainable energy solutions.</p>
                    <Link to="/contact" className="btn-primary mt-4">Contact Our Experts</Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
