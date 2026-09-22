import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Cpu, Brain, FlaskConical } from 'lucide-react';
import TiltCard from './TiltCard';

/* Positioned in the outer thirds only — the hero avatar occupies roughly the
   middle third of the viewport, so badges never land on the face. */
const badges = [
    {
        label: 'Backend Systems',
        detail: 'Concurrency · PostgreSQL · performance engineering',
        icon: Cpu,
        accent: '#6366f1',
        status: 'shipping',
        position: { top: '19%', left: '4.5%' },
        mobilePosition: { top: '14%', left: '1rem' },
        delay: 0,
        trajectory: {
            x: ['0vw', '11vw', '25vw', '37vw'],
            y: ['0vh', '-4vh', '6vh', '21vh'],
            rotate: [0, -2.5, 1.5, 3],
            fade: [0, 0.6, 0.84, 1],
        },
    },
    {
        label: 'Systems Research',
        detail: 'Distributed inference · multi-agent reliability',
        icon: Brain,
        accent: '#059669',
        status: 'researching',
        position: { top: '27%', right: '4.5%' },
        mobilePosition: { top: '22%', right: '1rem' },
        delay: 0.28,
        alignRight: true,
        trajectory: {
            x: ['0vw', '-8vw', '-22vw', '-34vw'],
            y: ['0vh', '7vh', '17vh', '14vh'],
            rotate: [0, 2, -1, -3],
            fade: [0, 0.54, 0.8, 0.97],
        },
        // Opens upward so its popover can never reach down into the
        // terminal identity panel on short viewports.
        openUp: true,
    },
    {
        label: 'AI Infrastructure',
        detail: 'Retrieval · model routing · inference systems',
        icon: FlaskConical,
        accent: '#0891b2',
        status: 'building',
        // 36% keeps the chip (plus its ±7px float) clear of the hero bio
        // panel's top edge, which starts at ~42% viewport height.
        position: { top: '36%', left: '7%' },
        mobilePosition: { top: '30%', left: '1.5rem' },
        delay: 0.56,
        trajectory: {
            x: ['0vw', '15vw', '31vw', '36vw'],
            y: ['0vh', '9vh', '13vh', '6vh'],
            rotate: [0, 2.5, -2, 2],
            fade: [0, 0.63, 0.86, 1],
        },
        // Opens upward so its popover can never cover the hero bio panel.
        openUp: true,
    },
];

const Badge = ({ badge, progress, reducedMotion, isNarrow }) => {
    const Icon = badge.icon;
    const orbitX = useTransform(progress, [0, 0.38, 0.73, 1], badge.trajectory.x);
    const orbitY = useTransform(progress, [0, 0.38, 0.73, 1], badge.trajectory.y);
    const orbitRotate = useTransform(progress, [0, 0.38, 0.73, 1], badge.trajectory.rotate);
    const orbitScale = useTransform(progress, [0, 0.56, 0.82, 1], [1, 1.025, 0.78, 0.46]);
    const orbitOpacity = useTransform(progress, badge.trajectory.fade, [1, 1, 0.48, 0]);
    const reducedOpacity = useTransform(progress, [0, 0.82, 1], [1, 1, 0]);
    const narrowY = useTransform(progress, [0, 1], ['0vh', '-6vh']);
    const pointerEvents = useTransform(progress, [0, 0.9, 0.901, 1], ['auto', 'auto', 'none', 'none']);

    const x = reducedMotion || isNarrow ? 0 : orbitX;
    const y = reducedMotion ? 0 : isNarrow ? narrowY : orbitY;
    const rotate = reducedMotion || isNarrow ? 0 : orbitRotate;
    const scale = reducedMotion || isNarrow ? 1 : orbitScale;
    const opacity = reducedMotion ? reducedOpacity : orbitOpacity;

    return (
        <motion.div
            className="badge-wrap absolute pointer-events-auto"
            style={{
                ...(isNarrow ? badge.mobilePosition : badge.position),
                x,
                y,
                rotate,
                scale,
                opacity,
                pointerEvents,
            }}
        >
            <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: badge.delay, ease: 'easeOut' }}
            >
                <TiltCard
                    max={11}
                    lift={-3}
                    scaleOnHover={1.02}
                    perspective={620}
                    className={`badge-chip group/badge ${badge.alignRight ? 'items-end text-right' : ''} ${
                        badge.openUp ? 'badge-up' : ''
                    }`}
                    style={{
                        '--badge-accent': badge.accent,
                    }}
                >
                    <div className="flex items-center gap-2">
                        {/* Live status dot: solid core + expanding echo ring. */}
                        <span className="status-dot" aria-hidden="true">
                            <span className="status-dot__ping" />
                            <span className="status-dot__core" />
                        </span>

                        <Icon size={13} strokeWidth={2.1} style={{ color: badge.accent }} />

                        <span className="text-code text-[11px] font-medium" style={{ color: badge.accent }}>
                            {badge.label}
                        </span>

                        <span className="badge-status text-code" style={{ color: badge.accent }}>
                            {badge.status}
                        </span>
                    </div>

                    {/* Hover-expanded detail — floats out of flow so the resting
                        chip stays a compact pill (see .badge-detail in index.css). */}
                    <div className="badge-detail">
                        <span
                            className="text-code text-[9.5px] uppercase tracking-[0.16em]"
                            style={{ color: badge.accent }}
                        >
                            {badge.status}
                        </span>
                        <p className="text-code text-[10.5px] text-[var(--text-dim)] leading-snug mt-1">
                            {badge.detail}
                        </p>
                    </div>
                </TiltCard>
            </motion.div>
        </motion.div>
    );
};

/* z-30 sits ABOVE <main> (z-10) and below the nav pill (z-40). The badges
   converge on the avatar as the hero exits; scale + opacity create the depth
   cue without touching the WebGL scene or adding a visible orbit path. */
const FloatingBadges = () => {
    const { scrollY } = useScroll();
    const reducedMotion = useReducedMotion();
    const orbitEnd = useRef(typeof window === 'undefined' ? 800 : window.innerHeight * 0.88);
    const [isNarrow, setIsNarrow] = useState(
        typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
    );

    useEffect(() => {
        const media = window.matchMedia('(max-width: 767px)');
        const measure = () => {
            const experienceTop = document.getElementById('trajectory')?.offsetTop || window.innerHeight;
            orbitEnd.current = Math.max(experienceTop - window.innerHeight * 0.1, 1);
            setIsNarrow(media.matches);
        };

        measure();
        window.addEventListener('resize', measure, { passive: true });
        media.addEventListener('change', measure);

        return () => {
            window.removeEventListener('resize', measure);
            media.removeEventListener('change', measure);
        };
    }, []);

    const rawProgress = useTransform(scrollY, (latest) =>
        Math.min(Math.max(latest / orbitEnd.current, 0), 1)
    );
    const progress = useSpring(rawProgress, { stiffness: 140, damping: 34, mass: 0.42 });

    return (
        <div className="fixed inset-0 z-30 pointer-events-none">
            {badges.map((badge) => (
                <Badge
                    key={badge.label}
                    badge={badge}
                    progress={progress}
                    reducedMotion={reducedMotion}
                    isNarrow={isNarrow}
                />
            ))}
        </div>
    );
};

export default FloatingBadges;
