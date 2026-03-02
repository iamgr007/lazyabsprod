'use client';

import { motion } from 'framer-motion';
import styles from './About.module.css';

const stats = [
    { value: '50+', label: 'Beats Produced' },
    { value: '10K+', label: 'Streams' },
    { value: '20+', label: 'Collaborations' },
    { value: '∞', label: 'Passion' },
];

export default function About() {
    return (
        <section className="section" id="about">
            <div className="container">
                <div className={styles.layout}>
                    <motion.div
                        className={styles.visualSide}
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className={styles.visualContainer}>
                            <div className={styles.avatar}>
                                <div className={styles.avatarInner}>
                                    <span className={styles.avatarIcon}>◆</span>
                                </div>
                                <div className={styles.avatarRing} />
                                <div className={styles.avatarRing2} />
                            </div>
                            <div className={styles.orbitalElements}>
                                <div className={styles.orbital1}>♫</div>
                                <div className={styles.orbital2}>⚡</div>
                                <div className={styles.orbital3}>⟐</div>
                            </div>
                        </div>

                        <motion.div
                            className={styles.statsGrid}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                        >
                            {stats.map((stat) => (
                                <div key={stat.label} className={styles.statCard}>
                                    <span className={styles.statValue}>{stat.value}</span>
                                    <span className={styles.statLabel}>{stat.label}</span>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>

                    <motion.div
                        className={styles.textSide}
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <span className="section-label">// about the producer</span>
                        <h2 className="section-title" style={{ textAlign: 'left' }}>
                            The Mind Behind{' '}
                            <span className="gradient-text">@lazyabsprod</span>
                        </h2>
                        <div className={styles.bio}>
                            <p>
                                I&apos;m not just making beats — I&apos;m building a movement. As a music producer
                                and tech enthusiast, I believe the future of music lies at the intersection
                                of creativity and decentralization.
                            </p>
                            <p>
                                Every beat I craft is a statement. Every production is a step toward a
                                world where artists truly own their art and fans directly support the
                                culture they love. No middlemen. No gatekeepers. Just pure, unfiltered
                                music.
                            </p>
                            <p>
                                From trap bangers to ambient soundscapes, my sound is as diverse as
                                my vision. I&apos;m here to share production knowledge, build a community
                                of like-minded creators, and pioneer the decentralized music revolution.
                            </p>
                        </div>

                        <div className={styles.tags}>
                            {['Producer', 'Beat Maker', 'Web3 Builder', 'Music Educator', 'Community Leader'].map((tag) => (
                                <span key={tag} className={styles.tag}>{tag}</span>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
