'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import styles from './MusicPlayer.module.css';

interface Track {
    id: string;
    title: string;
    artist: string;
    genre: string;
    duration: string;
    audioUrl: string;
    coverColor: string;
}

interface MusicPlayerProps {
    track: Track | null;
    onClose?: () => void;
}

export default function MusicPlayer({ track, onClose }: MusicPlayerProps) {
    const audioRef = useRef<HTMLAudioElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animFrameRef = useRef<number>(0);
    const audioContextRef = useRef<AudioContext | null>(null);
    const analyserRef = useRef<AnalyserNode | null>(null);
    const sourceCreatedRef = useRef<boolean>(false);

    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(0.8);

    const drawWaveform = useCallback(() => {
        const canvas = canvasRef.current;
        const analyser = analyserRef.current;
        if (!canvas || !analyser) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);

        const draw = () => {
            animFrameRef.current = requestAnimationFrame(draw);
            analyser.getByteFrequencyData(dataArray);

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const barWidth = (canvas.width / bufferLength) * 2.5;
            let x = 0;

            for (let i = 0; i < bufferLength; i++) {
                const barHeight = (dataArray[i] / 255) * canvas.height * 0.8;

                const gradient = ctx.createLinearGradient(0, canvas.height, 0, canvas.height - barHeight);
                gradient.addColorStop(0, 'rgba(168, 85, 247, 0.3)');
                gradient.addColorStop(0.5, 'rgba(168, 85, 247, 0.7)');
                gradient.addColorStop(1, 'rgba(34, 211, 238, 0.9)');

                ctx.fillStyle = gradient;
                ctx.fillRect(x, canvas.height - barHeight, barWidth - 1, barHeight);

                // Reflection
                ctx.fillStyle = 'rgba(168, 85, 247, 0.05)';
                ctx.fillRect(x, canvas.height, barWidth - 1, barHeight * 0.3);

                x += barWidth;
            }
        };

        draw();
    }, []);

    const initAudio = useCallback(() => {
        if (!audioRef.current || audioContextRef.current) return;

        try {
            const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
            const analyser = audioContext.createAnalyser();
            analyser.fftSize = 256;

            if (!sourceCreatedRef.current) {
                const source = audioContext.createMediaElementSource(audioRef.current);
                source.connect(analyser);
                analyser.connect(audioContext.destination);
                sourceCreatedRef.current = true;
            }

            audioContextRef.current = audioContext;
            analyserRef.current = analyser;

            drawWaveform();
        } catch {
            // Audio context creation failed silently
        }
    }, [drawWaveform]);

    useEffect(() => {
        if (track && audioRef.current) {
            audioRef.current.src = track.audioUrl;
            audioRef.current.volume = volume;
            setIsPlaying(false);
            setCurrentTime(0);
        }
    }, [track, volume]);

    useEffect(() => {
        return () => {
            cancelAnimationFrame(animFrameRef.current);
        };
    }, []);

    const togglePlay = async () => {
        if (!audioRef.current) return;

        if (!audioContextRef.current) {
            initAudio();
        }

        if (audioContextRef.current?.state === 'suspended') {
            await audioContextRef.current.resume();
        }

        if (isPlaying) {
            audioRef.current.pause();
        } else {
            try {
                await audioRef.current.play();
            } catch {
                // Playback failed
            }
        }
        setIsPlaying(!isPlaying);
    };

    const handleTimeUpdate = () => {
        if (audioRef.current) {
            setCurrentTime(audioRef.current.currentTime);
        }
    };

    const handleLoadedMetadata = () => {
        if (audioRef.current) {
            setDuration(audioRef.current.duration);
        }
    };

    const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!audioRef.current || !duration) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        audioRef.current.currentTime = percent * duration;
    };

    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const vol = parseFloat(e.target.value);
        setVolume(vol);
        if (audioRef.current) audioRef.current.volume = vol;
    };

    const formatTime = (time: number) => {
        if (!time || isNaN(time)) return '0:00';
        const min = Math.floor(time / 60);
        const sec = Math.floor(time % 60).toString().padStart(2, '0');
        return `${min}:${sec}`;
    };

    if (!track) return null;

    return (
        <div className={styles.player}>
            <audio
                ref={audioRef}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onEnded={() => setIsPlaying(false)}
            />

            <div className={styles.inner}>
                {/* Track Info */}
                <div className={styles.trackInfo}>
                    <div className={styles.coverArt} style={{ background: track.coverColor }}>
                        <div className={`${styles.coverIcon} ${isPlaying ? styles.spinning : ''}`}>
                            ♪
                        </div>
                    </div>
                    <div className={styles.trackMeta}>
                        <span className={styles.trackTitle}>{track.title}</span>
                        <span className={styles.trackArtist}>{track.artist}</span>
                    </div>
                </div>

                {/* Controls + Progress */}
                <div className={styles.controls}>
                    <div className={styles.controlButtons}>
                        <button className={styles.controlBtn} aria-label="Previous">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
                            </svg>
                        </button>
                        <button className={styles.playBtn} onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'}>
                            {isPlaying ? (
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                                </svg>
                            ) : (
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M8 5v14l11-7z" />
                                </svg>
                            )}
                        </button>
                        <button className={styles.controlBtn} aria-label="Next">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
                            </svg>
                        </button>
                    </div>

                    <div className={styles.progressRow}>
                        <span className={styles.time}>{formatTime(currentTime)}</span>
                        <div className={styles.progressBar} onClick={handleSeek}>
                            <div
                                className={styles.progressFill}
                                style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
                            />
                            <div
                                className={styles.progressHandle}
                                style={{ left: `${duration ? (currentTime / duration) * 100 : 0}%` }}
                            />
                        </div>
                        <span className={styles.time}>{formatTime(duration)}</span>
                    </div>
                </div>

                {/* Canvas + Volume */}
                <div className={styles.rightSection}>
                    <canvas ref={canvasRef} className={styles.visualizer} width={120} height={40} />
                    <div className={styles.volumeControl}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className={styles.volumeIcon}>
                            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
                        </svg>
                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.01"
                            value={volume}
                            onChange={handleVolumeChange}
                            className={styles.volumeSlider}
                        />
                    </div>
                </div>

                {onClose && (
                    <button className={styles.closeBtn} onClick={onClose} aria-label="Close player">
                        ✕
                    </button>
                )}
            </div>
        </div>
    );
}
