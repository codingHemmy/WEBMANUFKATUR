import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import styles from './ChromaGrid.module.css';

const ChromaGrid = ({
    items,
    radius = 300,
    damping = 0.45,
    fadeOut = 0.6,
    ease = 'power3.out'
}) => {
    const rootRef = useRef(null);
    const fadeRef = useRef(null);
    // Refs for GSAP quickSetters
    const setX = useRef(null);
    const setY = useRef(null);
    const pos = useRef({ x: 0, y: 0 });

    // Default "Ice Cold" data if no items provided
    const demo = [
        {
            image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop',
            title: 'Digital Strategy',
            subtitle: 'System Design',
            handle: 'SRV-01',
            borderColor: '#38BDF8', // Cyan
            gradient: 'linear-gradient(145deg, #020408, #38BDF8)',
        },
        {
            image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop',
            title: 'UI Engineering',
            subtitle: 'Interface Ops',
            handle: 'SRV-02',
            borderColor: '#94A3B8', // Slate
            gradient: 'linear-gradient(145deg, #020408, #94A3B8)',
        },
        {
            image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop',
            title: 'Backend Systems',
            subtitle: 'API Architecture',
            handle: 'SRV-03',
            borderColor: '#F8FAFC', // White
            gradient: 'linear-gradient(145deg, #020408, #F8FAFC)',
        },
        {
            image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop',
            title: 'Brand Identity',
            subtitle: 'Visual Systems',
            handle: 'SRV-04',
            borderColor: '#38BDF8',
            gradient: 'linear-gradient(145deg, #020408, #38BDF8)',
        },
    ];

    const data = items?.length ? items : demo;

    useEffect(() => {
        const el = rootRef.current;
        if (!el) return;

        // GSAP QuickSetters for performance
        setX.current = gsap.quickSetter(el, '--x', 'px');
        setY.current = gsap.quickSetter(el, '--y', 'px');

        const { width, height } = el.getBoundingClientRect();
        pos.current = { x: width / 2, y: height / 2 };

        setX.current(pos.current.x);
        setY.current(pos.current.y);
    }, []);

    const moveTo = (x, y) => {
        gsap.to(pos.current, {
            x,
            y,
            duration: damping,
            ease,
            onUpdate: () => {
                setX.current?.(pos.current.x);
                setY.current?.(pos.current.y);
            },
            overwrite: true
        });
    };

    const handleMove = (e) => {
        if (!rootRef.current) return;
        const r = rootRef.current.getBoundingClientRect();
        moveTo(e.clientX - r.left, e.clientY - r.top);

        if (fadeRef.current) {
            gsap.to(fadeRef.current, { opacity: 0, duration: 0.25, overwrite: true });
        }
    };

    const handleLeave = () => {
        if (fadeRef.current) {
            gsap.to(fadeRef.current, {
                opacity: 1,
                duration: fadeOut,
                overwrite: true
            });
        }
    };

    const handleCardMove = (e) => {
        const c = e.currentTarget;
        const rect = c.getBoundingClientRect();
        c.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        c.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    };

    const maskImageStyle = {
        maskImage: `radial-gradient(circle var(--r) at var(--x) var(--y), transparent 0%, transparent 15%, rgba(0,0,0,0.10) 30%, rgba(0,0,0,0.22) 45%, rgba(0,0,0,0.35) 60%, rgba(0,0,0,0.50) 75%, rgba(0,0,0,0.68) 88%, white 100%)`,
        WebkitMaskImage: `radial-gradient(circle var(--r) at var(--x) var(--y), transparent 0%, transparent 15%, rgba(0,0,0,0.10) 30%, rgba(0,0,0,0.22) 45%, rgba(0,0,0,0.35) 60%, rgba(0,0,0,0.50) 75%, rgba(0,0,0,0.68) 88%, white 100%)`
    };

    const fadeMaskImageStyle = {
        maskImage: `radial-gradient(circle var(--r) at var(--x) var(--y), white 0%, white 15%, rgba(255,255,255,0.90) 30%, rgba(255,255,255,0.78) 45%, rgba(255,255,255,0.65) 60%, rgba(255,255,255,0.50) 75%, rgba(255,255,255,0.32) 88%, transparent 100%)`,
        WebkitMaskImage: `radial-gradient(circle var(--r) at var(--x) var(--y), white 0%, white 15%, rgba(255,255,255,0.90) 30%, rgba(255,255,255,0.78) 45%, rgba(255,255,255,0.65) 60%, rgba(255,255,255,0.50) 75%, rgba(255,255,255,0.32) 88%, transparent 100%)`
    };

    return (
        <div
            ref={rootRef}
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
            className={styles.chromaGrid}
            style={{
                '--r': `${radius}px`,
                '--x': '50%',
                '--y': '50%'
            }}
        >
            {data.map((c, i) => (
                <article
                    key={i}
                    onMouseMove={handleCardMove}
                    className={styles.item}
                    style={{
                        '--card-border': c.borderColor || 'transparent',
                        // background: c.gradient, // Removed gradient bg to keep it dark
                        '--spotlight-color': 'rgba(255, 255, 255, 0.1)'
                    }}
                >
                    <div
                        className={styles.spotlightLayer}
                        style={{
                            background: 'radial-gradient(circle at var(--mouse-x) var(--mouse-y), var(--spotlight-color), transparent 70%)'
                        }}
                    />
                    <div className={styles.contentLayer}>
                        <img src={c.image} alt={c.title} className={styles.image} />
                    </div>
                    <footer className={styles.footer}>
                        <h3 className={styles.title}>{c.title}</h3>
                        {c.handle && <span className={styles.handle}>{c.handle}</span>}
                        <p className={styles.subtitle}>{c.subtitle}</p>
                    </footer>
                </article>
            ))}

            {/* Grayscale Overlay */}
            <div
                className={styles.overlay}
                style={maskImageStyle}
            />

            {/* Fade Overlay */}
            <div
                ref={fadeRef}
                className={styles.fadeLayer}
                style={{ ...fadeMaskImageStyle, opacity: 1 }}
            />
        </div>
    );
};

export default ChromaGrid;
