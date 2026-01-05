import { useEffect } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import styles from './AnimatedBackground.module.css';

const AnimatedBackground = ({ colors = ['#E36C09', '#1F497D'], animationDuration = 20, speed = 1, interactive = false }) => {
    // Mouse position state for interaction
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth spring animation for mouse movement
    const springConfig = { damping: 25, stiffness: 150 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    useEffect(() => {
        if (!interactive) return;

        const handleMouseMove = (e) => {
            const { innerWidth, innerHeight } = window;
            const x = e.clientX / innerWidth - 0.5;
            const y = e.clientY / innerHeight - 0.5;
            mouseX.set(x);
            mouseY.set(y);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [interactive, mouseX, mouseY]);

    // Parallax transforms
    const moveX1 = useTransform(springX, [-0.5, 0.5], [20, -20]);
    const moveY1 = useTransform(springY, [-0.5, 0.5], [20, -20]);

    const moveX2 = useTransform(springX, [-0.5, 0.5], [-30, 30]);
    const moveY2 = useTransform(springY, [-0.5, 0.5], [-30, 30]);

    const moveX3 = useTransform(springX, [-0.5, 0.5], [40, -40]);
    const moveY3 = useTransform(springY, [-0.5, 0.5], [40, -40]);

    // Calculate duration based on speed prop (higher speed = lower duration)
    const duration = animationDuration / speed;

    const definitions = (id) => (
        <defs>
            <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={colors[0]} stopOpacity="0.4" />
                <stop offset="100%" stopColor={colors[1]} stopOpacity="0.4" />
            </linearGradient>
        </defs>
    );

    const gradientId = `gradient-${colors[0].replace('#', '')}-${colors[1].replace('#', '')}`;

    return (
        <div className={styles.backgroundContainer}>
            <svg
                className={styles.svgBackground}
                xmlns="http://www.w3.org/2000/svg"
                width="100%"
                height="100%"
                preserveAspectRatio="none"
            >
                {definitions(gradientId)}

                {/* Base Gradient Layer */}
                <rect width="100%" height="100%" fill={`url(#${gradientId})`} />

                {/* Animated Shapes */}
                {/* Large Background Shapes */}
                <motion.path
                    d="M0,0 L400,300 L0,600 Z"
                    fill="rgba(255,255,255,0.05)"
                    animate={{
                        d: ["M0,0 L400,300 L0,600 Z", "M450,250 L0,600 Z", "M0,0 L400,300 L0,600 Z"]
                    }}
                    style={{ x: interactive ? moveX1 : 0, y: interactive ? moveY1 : 0 }}
                    transition={{ duration: duration, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                />

                <motion.path
                    d="M400,300 L800,0 L800,600 Z"
                    fill="rgba(0,0,0,0.05)"
                    animate={{
                        d: ["M400,300 L800,0 L800,600 Z", "M350,350 L800,0 L800,600 Z", "M400,300 L800,0 L800,600 Z"]
                    }}
                    style={{ x: interactive ? moveX2 : 0, y: interactive ? moveY2 : 0 }}
                    transition={{ duration: duration, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                />

                {/* Floating Triangles - Group 1 */}
                <motion.path
                    d="M 100 100 L 150 200 L 50 200 Z"
                    fill="rgba(255,255,255,0.03)"
                    initial={{ x: 0, y: 0, rotate: 0 }}
                    animate={{
                        x: [0, 50, -30, 0],
                        y: [0, -40, 20, 0],
                        rotate: [0, 10, -5, 0],
                    }}
                    style={{ x: interactive ? moveX3 : undefined, y: interactive ? moveY3 : undefined }}
                    transition={{ duration: duration, repeat: Infinity, ease: "linear" }}
                />
            </svg>

            {/* Separate SVG or Divs for floating elements to avoid specific SVG transform conflicts easily, 
                or just overlay another SVG for smaller particles */}
            <FloatingParticles
                interactive={interactive}
                mouseX={mouseX}
                mouseY={mouseY}
                duration={duration}
                color={colors[1]}
            />
        </div>
    );
};

const FloatingParticles = ({ interactive, mouseX, mouseY, duration, color }) => {
    // Parallax for particles
    const springConfig = { damping: 20, stiffness: 100 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    // Create multiple layers of parallax
    const moveX_L1 = useTransform(springX, [-0.5, 0.5], [50, -50]);
    const moveY_L1 = useTransform(springY, [-0.5, 0.5], [50, -50]);

    const moveX_L2 = useTransform(springX, [-0.5, 0.5], [-80, 80]);
    const moveY_L2 = useTransform(springY, [-0.5, 0.5], [-80, 80]);

    // Random shapes data
    const particles = [
        // Top Left
        { top: '15%', left: '10%', size: 40, rotate: [0, 90], delay: 0, layer: 1 },
        { top: '25%', left: '20%', size: 20, rotate: [0, -60], delay: 1, layer: 2 },
        // Top Right
        { top: '10%', left: '85%', size: 60, rotate: [0, 45], delay: 2, layer: 1 },
        { top: '30%', left: '80%', size: 25, rotate: [0, -120], delay: 0.5, layer: 2 },
        // Bottom Left
        { top: '70%', left: '15%', size: 50, rotate: [0, 180], delay: 1.5, layer: 1 },
        { top: '80%', left: '25%', size: 30, rotate: [0, -90], delay: 3, layer: 2 },
        // Bottom Right
        { top: '65%', left: '90%', size: 45, rotate: [0, 60], delay: 2.5, layer: 1 },
        { top: '85%', left: '80%', size: 20, rotate: [0, -45], delay: 0, layer: 2 },
        // Center-ish
        { top: '40%', left: '50%', size: 35, rotate: [0, 120], delay: 4, layer: 2 },
        { top: '55%', left: '45%', size: 15, rotate: [0, -180], delay: 1, layer: 1 },
    ];

    return (
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
            {particles.map((p, i) => (
                <motion.div
                    key={i}
                    style={{
                        position: 'absolute',
                        top: p.top,
                        left: p.left,
                        width: p.size,
                        height: p.size,
                        backgroundColor: 'rgba(255,255,255,0.08)',
                        clipPath: i % 2 === 0 ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : 'polygon(25% 0%, 100% 0%, 75% 100%, 0% 100%)', // Triangle or Trapezoid
                        x: interactive ? (p.layer === 1 ? moveX_L1 : moveX_L2) : 0,
                        y: interactive ? (p.layer === 1 ? moveY_L1 : moveY_L2) : 0,
                    }}
                    animate={{
                        y: [0, -30, 0],
                        rotate: p.rotate,
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        duration: duration * (0.8 + Math.random() * 0.4), // Randomize duration slightly
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                        delay: p.delay
                    }}
                />
            ))}
        </div>
    )
}

export default AnimatedBackground;
