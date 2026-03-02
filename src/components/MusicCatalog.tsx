'use client';

import { motion } from 'framer-motion';
import styles from './MusicCatalog.module.css';

export interface Track {
    id: string;
    title: string;
    artist: string;
    genre: string;
    duration: string;
    audioUrl: string;
    coverColor: string;
}

const tracks: Track[] = [
    {
        id: '1',
        title: 'Midnight Protocol',
        artist: '@lazyabsprod',
        genre: 'Trap',
        duration: '3:24',
        audioUrl: '',
        coverColor: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)',
    },
    {
        id: '2',
        title: 'Neon Dreams',
        artist: '@lazyabsprod',
        genre: 'Lo-Fi',
        duration: '2:58',
        audioUrl: '',
        coverColor: 'linear-gradient(135deg, #06b6d4 0%, #22d3ee 100%)',
    },
    {
        id: '3',
        title: 'Breaking Chains',
        artist: '@lazyabsprod',
        genre: 'Hip-Hop',
        duration: '4:12',
        audioUrl: '',
        coverColor: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)',
    },
    {
        id: '4',
        title: 'Digital Sunset',
        artist: '@lazyabsprod',
        genre: 'Ambient',
        duration: '5:01',
        audioUrl: '',
        coverColor: 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)',
    },
    {
        id: '5',
        title: 'Ghost Frequency',
        artist: '@lazyabsprod',
        genre: 'Trap',
        duration: '3:45',
        audioUrl: '',
        coverColor: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
    },
    {
        id: '6',
        title: 'Void Walker',
        artist: '@lazyabsprod',
        genre: 'Dark Ambient',
        duration: '4:33',
        audioUrl: '',
        coverColor: 'linear-gradient(135deg, #6366f1 0%, #818cf8 100%)',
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

interface MusicCatalogProps {
    onTrackSelect: (track: Track) => void;
}

export default function MusicCatalog({ onTrackSelect }: MusicCatalogProps) {
    return (
        <section className="section" id="music">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">// discography</span>
                    <h2 className="section-title">
                        Latest <span className="gradient-text">Beats</span>
                    </h2>
                    <p className="section-subtitle">
                        Original productions crafted with passion. Click any track to preview.
                    </p>
                </motion.div>

                <motion.div
                    className={styles.grid}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                >
                    {tracks.map((track, i) => (
                        <motion.div
                            key={track.id}
                            className={styles.card}
                            variants={cardVariants}
                            whileHover={{ y: -8 }}
                            onClick={() => onTrackSelect(track)}
                        >
                            <div className={styles.cover} style={{ background: track.coverColor }}>
                                <div className={styles.coverOverlay}>
                                    <div className={styles.playIcon}>
                                        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                    </div>
                                </div>
                                <span className={styles.trackNumber}>
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                <div className={styles.waveformPreview}>
                                    {Array.from({ length: 20 }).map((_, j) => (
                                        <div
                                            key={j}
                                            className={styles.bar}
                                            style={{
                                                height: `${20 + Math.random() * 60}%`,
                                                animationDelay: `${j * 0.05}s`,
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className={styles.info}>
                                <h3 className={styles.title}>{track.title}</h3>
                                <p className={styles.artist}>{track.artist}</p>
                                <div className={styles.meta}>
                                    <span className={styles.genre}>{track.genre}</span>
                                    <span className={styles.duration}>{track.duration}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
