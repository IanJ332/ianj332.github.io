import React, { useEffect, useRef, useState } from 'react';
import {
    motion,
    useMotionTemplate,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from 'framer-motion';
import { Cpu, Brain, FlaskConical } from 'lucide-react';
import TiltCard from './TiltCard';
import { AVATAR_HERO_TO_TRAJECTORY_SHIFT } from '../data/avatarMotion';

const ORBIT_STOPS = [0, 0.38, 0.73, 1];

const interpolateStops = (values, progress) => {
    if (progress <= ORBIT_STOPS[0]) return values[0];

    for (let i = 1; i < ORBIT_STOPS.length; i += 1) {
        if (progress <= ORBIT_STOPS[i]) {
            const segmentProgress =
                (progress - ORBIT_STOPS[i - 1]) / (ORBIT_STOPS[i] - ORBIT_STOPS[i - 1]);
            return values[i - 1] + (values[i] - values[i - 1]) * segmentProgress;
        }
    }

    return values[values.length - 1];
};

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
            x: [0, 11, 27, 38],
            y: [0, -4, 4, 13],
            rotate: [0, -2.5, 1.5, 3],
            fade: [0, 0.68, 0.92, 1],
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
            x: [0, -8, -24, -31],
            y: [0, 7, 16, 30],
            rotate: [0, 2, -1, -3],
            fade: [0, 0.62, 0.9, 1],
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
            x: [0, 15, 28, 32],
            y: [0, 9, 14, 24],
            rotate: [0, 2.5, -2, 2],
            fade: [0, 0.72, 0.94, 1],
        },
        // Opens upward so its popover can never cover the hero bio panel.
        openUp: true,
    },
];

const Badge = ({ badge, progress, characterFrame, occlusionProgress, reducedMotion, isCompact }) => {
    const Icon = badge.icon;
    const orbitX = useTransform([progress, characterFrame], ([orbitProgress, frameProgress]) => {
        const orbitOffset = interpolateStops(badge.trajectory.x, orbitProgress);
        const characterOffset = frameProgress * AVATAR_HERO_TO_TRAJECTORY_SHIFT.xVw;
        return `${orbitOffset + characterOffset}vw`;
    });
    const orbitY = useTransform([progress, characterFrame], ([orbitProgress, frameProgress]) => {
        const orbitOffset = interpolateStops(badge.trajectory.y, orbitProgress);
        const characterOffset = frameProgress * AVATAR_HERO_TO_TRAJECTORY_SHIFT.yVh;
        return `${orbitOffset + characterOffset}vh`;
    });
    const orbitRotate = useTransform(progress, [0, 0.38, 0.73, 1], badge.trajectory.rotate);
    const orbitScale = useTransform(occlusionProgress, [0, 0.62, 1], [1, 1, 0.72]);
    const orbitOpacity = useTransform(occlusionProgress, badge.trajectory.fade, [1, 1, 0.38, 0]);
    const reducedOpacity = useTransform(progress, [0, 0.82, 1], [1, 1, 0]);
    const narrowY = useTransform(progress, [0, 1], ['0vh', '-6vh']);
    const orbitPointerEvents = useTransform(
        occlusionProgress,
        [0, 0.82, 0.821, 1],
        ['auto', 'auto', 'none', 'none']
    );
    const compactPointerEvents = useTransform(
        progress,
        [0, 0.9, 0.901, 1],
        ['auto', 'auto', 'none', 'none']
    );

    const x = reducedMotion || isCompact ? 0 : orbitX;
    const y = reducedMotion ? 0 : isCompact ? narrowY : orbitY;
    const rotate = reducedMotion || isCompact ? 0 : orbitRotate;
    const scale = reducedMotion || isCompact ? 1 : orbitScale;
    const opacity = reducedMotion || isCompact ? reducedOpacity : orbitOpacity;
    const pointerEvents = reducedMotion || isCompact ? compactPointerEvents : orbitPointerEvents;

    return (
        <motion.div
            className="badge-wrap absolute pointer-events-auto"
            style={{
                ...(isCompact ? badge.mobilePosition : badge.position),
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
const FloatingBadges = ({ currentSection }) => {
    const { scrollY } = useScroll();
    const reducedMotion = useReducedMotion();
    const orbitEnd = useRef(typeof window === 'undefined' ? 800 : window.innerHeight * 0.88);
    const [isCompact, setIsCompact] = useState(
        typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches
    );
    const characterFrameTarget = useMotionValue(currentSection === 'about' ? 0 : 1);
    const characterFrame = useSpring(characterFrameTarget, { stiffness: 34, damping: 7.4, mass: 1 });

    useEffect(() => {
        characterFrameTarget.set(currentSection === 'about' ? 0 : 1);
    }, [characterFrameTarget, currentSection]);

    useEffect(() => {
        const media = window.matchMedia('(max-width: 1023px)');
        const measure = () => {
            const experienceTop = document.getElementById('trajectory')?.offsetTop || window.innerHeight;
            orbitEnd.current = Math.max(experienceTop - window.innerHeight * 0.1, 1);
            setIsCompact(media.matches);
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
    const occlusionProgress = useTransform([progress, characterFrame], ([orbitProgress, frameProgress]) => {
        const convergence = Math.min(Math.max((orbitProgress - 0.78) / 0.22, 0), 1);
        const characterArrival = Math.min(Math.max((frameProgress - 0.58) / 0.42, 0), 1);
        return Math.min(convergence, characterArrival);
    });
    const maskCenterX = useTransform(
        characterFrame,
        (frameProgress) => `${50 + frameProgress * AVATAR_HERO_TO_TRAJECTORY_SHIFT.xVw}%`
    );
    const maskCenterY = useTransform(
        characterFrame,
        (frameProgress) => `${56 + frameProgress * AVATAR_HERO_TO_TRAJECTORY_SHIFT.yVh}%`
    );
    const avatarOcclusionMask = useMotionTemplate`radial-gradient(ellipse 19vw 55vh at ${maskCenterX} ${maskCenterY}, transparent 0%, transparent 76%, rgba(0, 0, 0, 0.16) 88%, black 100%)`;
    const compactAvatarOcclusionMask =
        'radial-gradient(ellipse 55vw 53vh at 50% 71%, transparent 0%, transparent 76%, rgba(0, 0, 0, 0.16) 88%, black 100%)';

    return (
        <motion.div
            className="fixed inset-0 z-30 pointer-events-none"
            style={{
                maskImage: isCompact ? compactAvatarOcclusionMask : avatarOcclusionMask,
                WebkitMaskImage: isCompact ? compactAvatarOcclusionMask : avatarOcclusionMask,
            }}
        >
            {badges.map((badge) => (
                <Badge
                    key={badge.label}
                    badge={badge}
                    progress={progress}
                    characterFrame={characterFrame}
                    occlusionProgress={occlusionProgress}
                    reducedMotion={reducedMotion}
                    isCompact={isCompact}
                />
            ))}
        </motion.div>
    );
};

export default FloatingBadges;
