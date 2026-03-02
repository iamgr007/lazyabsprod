'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from './Footer.module.css';

const socials = [
    {
        name: 'Twitter / X',
        url: 'https://twitter.com/lazyabsprod',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        ),
    },
    {
        name: 'Instagram',
        url: 'https://instagram.com/lazyabsprod',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
        ),
    },
    {
        name: 'YouTube',
        url: 'https://youtube.com/@lazyabsprod',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
        ),
    },
    {
        name: 'SoundCloud',
        url: 'https://soundcloud.com/lazyabsprod',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M1.175 12.225c-.051 0-.094.046-.101.1l-.233 2.154.233 2.105c.007.058.05.098.101.098.05 0 .09-.04.099-.098l.255-2.105-.27-2.154c-.009-.06-.05-.1-.1-.1zm-.899.828c-.06 0-.091.037-.104.094L0 14.479l.172 1.308c.013.06.045.094.104.094.058 0 .09-.038.104-.094l.21-1.308-.21-1.332c-.014-.057-.045-.094-.104-.094zm1.8-1.143c-.066 0-.12.048-.12.114l-.217 2.455.217 2.378c0 .066.054.114.12.114.063 0 .114-.048.12-.114l.248-2.378-.248-2.455c-.006-.066-.057-.114-.12-.114zm.898-.055c-.074 0-.131.06-.131.127l-.2 2.525.2 2.44c0 .071.057.127.131.127s.13-.056.137-.127l.233-2.44-.233-2.525c-.007-.068-.063-.127-.137-.127zm.932-.252c-.08 0-.145.065-.145.14l-.184 2.637.184 2.483c0 .08.065.14.145.14.08 0 .14-.06.145-.14l.213-2.483-.213-2.637c-.005-.075-.065-.14-.145-.14zm.92-.264c-.088 0-.159.072-.159.153l-.166 2.748.166 2.502c0 .085.07.153.159.153.086 0 .155-.068.162-.153l.193-2.502-.193-2.748c-.007-.08-.076-.153-.162-.153zm.93-.182c-.094 0-.17.078-.17.166l-.149 2.764.148 2.51c0 .092.076.166.17.166s.166-.074.172-.166l.172-2.51-.172-2.764c-.006-.088-.078-.166-.172-.166zm.928-.16c-.1 0-.182.084-.182.178l-.132 2.759.132 2.518c0 .1.082.178.182.178.098 0 .178-.078.184-.178l.153-2.518-.153-2.759c-.006-.094-.086-.178-.184-.178zm.93-.09c-.108 0-.195.09-.195.192l-.114 2.683.114 2.524c0 .108.087.192.195.192.106 0 .19-.084.196-.192l.13-2.524-.13-2.683c-.006-.1-.09-.192-.196-.192zm.985-.102c-.114 0-.205.095-.205.205l-.097 2.619.097 2.518c0 .114.091.205.205.205.113 0 .202-.091.208-.205l.112-2.518-.112-2.619c-.006-.11-.095-.205-.208-.205zm12.262 1.026c-.475 0-.922.114-1.316.315-.27-3.045-2.834-5.424-5.96-5.424-.832 0-1.632.18-2.343.474-.267.11-.338.223-.341.44v10.721c.003.225.177.41.4.427h9.56a3.093 3.093 0 003.093-3.093 3.093 3.093 0 00-3.093-3.093v.233z" />
            </svg>
        ),
    },
    {
        name: 'Spotify',
        url: 'https://open.spotify.com/artist/lazyabsprod',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
            </svg>
        ),
    },
];

export default function Footer() {
    return (
        <footer className={styles.footer} id="contact">
            <div className={styles.topGlow} />
            <div className="container">
                <motion.div
                    className={styles.content}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className={styles.brand}>
                        <div className={styles.logo}>
                            <Image src="/logo.png" alt="LazyAbsProd" width={32} height={32} className={styles.logoImg} />
                            <span className={styles.logoText}>lazy<span className="gradient-text">abs</span>prod</span>
                        </div>
                        <p className={styles.tagline}>
                            Crafting beats. Building culture. Moving the sound forward.
                        </p>
                    </div>

                    <div className={styles.links}>
                        <div className={styles.linkGroup}>
                            <h4 className={styles.linkTitle}>Navigate</h4>
                            <a href="#music" className={styles.link}>Music</a>
                            <a href="#about" className={styles.link}>About</a>
                            <a href="#blog" className={styles.link}>Blog</a>
                        </div>
                        <div className={styles.linkGroup}>
                            <h4 className={styles.linkTitle}>Projects</h4>
                            <a href="https://dcentralmusic.com" target="_blank" rel="noopener noreferrer" className={styles.link}>
                                DcentralMusic ↗
                            </a>
                            <span className={styles.link} style={{ opacity: 0.4 }}>Beat Store (Soon)</span>
                            <span className={styles.link} style={{ opacity: 0.4 }}>Sample Packs (Soon)</span>
                        </div>
                    </div>

                    <div className={styles.newsletter}>
                        <h4 className={styles.linkTitle}>Stay Updated</h4>
                        <p className={styles.newsletterText}>
                            Get notified about new beats, collabs, and drops.
                        </p>
                        <div className={styles.emailForm}>
                            <input
                                type="email"
                                placeholder="your@email.com"
                                className={styles.emailInput}
                            />
                            <button className={`btn btn-primary ${styles.emailBtn}`}>
                                Join
                            </button>
                        </div>
                    </div>
                </motion.div>

                <div className={styles.bottomBar}>
                    <div className={styles.socials}>
                        {socials.map((social) => (
                            <a
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.socialLink}
                                aria-label={social.name}
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>
                    <p className={styles.copyright}>
                        © 2026 @lazyabsprod. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
