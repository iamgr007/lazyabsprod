'use client';

import { motion } from 'framer-motion';
import styles from './Blog.module.css';

const posts = [
    {
        id: '1',
        category: 'Thoughts',
        title: 'Why Music Should Be Decentralized',
        excerpt: 'The music industry is broken. Artists get pennies while platforms take billions. It\'s time for a revolution powered by blockchain.',
        date: 'Coming Soon',
        readTime: '5 min read',
        color: 'var(--accent-purple)',
    },
    {
        id: '2',
        category: 'Production Tips',
        title: '808 Patterns That Hit Different',
        excerpt: 'Master the art of 808 bass patterns. From simple bounces to complex slides that make your beats slap harder.',
        date: 'Coming Soon',
        readTime: '8 min read',
        color: 'var(--accent-cyan)',
    },
    {
        id: '3',
        category: 'Tutorial',
        title: 'Building Your First Beat from Scratch',
        excerpt: 'A comprehensive guide for beginners. Learn how to create a professional-sounding beat using free tools and plugins.',
        date: 'Coming Soon',
        readTime: '12 min read',
        color: 'var(--accent-pink)',
    },
    {
        id: '4',
        category: 'Thoughts',
        title: 'NFTs × Music: The Real Use Case',
        excerpt: 'Forget overpriced JPEGs. Music NFTs represent true ownership, direct artist support, and a new creative economy.',
        date: 'Coming Soon',
        readTime: '6 min read',
        color: 'var(--accent-orange)',
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.1 },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Blog() {
    return (
        <section className="section" id="blog">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">// blog & insights</span>
                    <h2 className="section-title">
                        Thoughts & <span className="gradient-text">Tutorials</span>
                    </h2>
                    <p className="section-subtitle">
                        Production tips, industry insights, and the future of music — straight from the studio.
                    </p>
                </motion.div>

                <motion.div
                    className={styles.grid}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                >
                    {posts.map((post) => (
                        <motion.article
                            key={post.id}
                            className={styles.card}
                            variants={cardVariants}
                            whileHover={{ y: -6 }}
                        >
                            <div className={styles.cardTop}>
                                <span className={styles.category} style={{ color: post.color, borderColor: `${post.color}33` }}>
                                    {post.category}
                                </span>
                                <span className={styles.readTime}>{post.readTime}</span>
                            </div>

                            <h3 className={styles.title}>{post.title}</h3>
                            <p className={styles.excerpt}>{post.excerpt}</p>

                            <div className={styles.cardBottom}>
                                <span className={styles.date}>{post.date}</span>
                                <span className={styles.readMore}>
                                    Read More
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </span>
                            </div>

                            <div
                                className={styles.accentLine}
                                style={{ background: `linear-gradient(to right, ${post.color}, transparent)` }}
                            />
                        </motion.article>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
