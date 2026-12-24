import { useEffect } from 'react';
import { motion } from 'framer-motion';
import './SplashLogo.css';

export function AnimatedLogoMark({ size = 180, animateLoop = false }) {
  const transitionBase = animateLoop
    ? { repeat: Infinity, repeatDelay: 2.2 }
    : {};

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="mynotes-svg-logo"
      aria-label="MyNotes animated folder logo"
    >
      {/* Curved ink line drawn by the pen */}
      <motion.path
        d="M16 142 C 26 144, 34 150, 44 146 C 53 142, 57 132, 62 126"
        stroke="#2a575e"
        strokeWidth="2.2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{
          duration: 0.75,
          delay: 0.9,
          ease: [0.22, 1, 0.36, 1],
          ...transitionBase,
        }}
      />

      {/* Folder back shadow plate */}
      <motion.path
        d="M72 62 C72 56 77 52 83 52 H112 C116 52 120 54 123 58 L128 65 H166 C172 65 177 70 177 76 V142 C177 148 172 153 166 153 H83 C77 153 72 148 72 142 V62 Z"
        fill="#6b5c22"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: '124px 104px' }}
      />

      {/* Paper 1: Deep Teal */}
      <motion.g
        initial={{ y: 42, opacity: 0, rotate: -4 }}
        animate={{ y: 0, opacity: 1, rotate: -10 }}
        transition={{
          duration: 0.55,
          delay: 0.28,
          type: 'spring',
          stiffness: 210,
          damping: 18,
          ...transitionBase,
        }}
        style={{ transformOrigin: '104px 110px' }}
      >
        <rect x="84" y="34" width="46" height="82" rx="4" fill="#2e606b" />
        <line x1="92" y1="50" x2="118" y2="50" stroke="#7fb0b8" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
        <line x1="92" y1="59" x2="114" y2="59" stroke="#7fb0b8" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
      </motion.g>

      {/* Paper 2: Forest Green */}
      <motion.g
        initial={{ y: 46, opacity: 0, rotate: 0 }}
        animate={{ y: 0, opacity: 1, rotate: 1 }}
        transition={{
          duration: 0.55,
          delay: 0.42,
          type: 'spring',
          stiffness: 210,
          damping: 18,
          ...transitionBase,
        }}
        style={{ transformOrigin: '128px 110px' }}
      >
        <rect x="116" y="36" width="44" height="84" rx="4" fill="#4f9354" />
        <line x1="124" y1="52" x2="150" y2="52" stroke="#d5f2cf" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
        <line x1="124" y1="62" x2="145" y2="62" stroke="#d5f2cf" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
      </motion.g>

      {/* Paper 3: Light Leaf Green */}
      <motion.g
        initial={{ y: 46, opacity: 0, rotate: 5 }}
        animate={{ y: 0, opacity: 1, rotate: 14 }}
        transition={{
          duration: 0.55,
          delay: 0.56,
          type: 'spring',
          stiffness: 210,
          damping: 18,
          ...transitionBase,
        }}
        style={{ transformOrigin: '150px 118px' }}
      >
        <rect x="136" y="42" width="44" height="90" rx="4" fill="#77b857" />
        <line x1="144" y1="59" x2="170" y2="59" stroke="#eefad9" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
        <line x1="144" y1="69" x2="165" y2="69" stroke="#eefad9" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
      </motion.g>

      {/* Folder Front Yellow-Gold Cover */}
      <motion.path
        d="M67 66 C67 59 72 54 79 54 H107 C112 54 116 56 119 60 L124 67 H162 C169 67 174 72 174 79 V142 C174 149 169 154 162 154 H79 C72 154 67 149 67 142 V66 Z"
        fill="url(#folderGoldGrad)"
        initial={{ opacity: 0, y: 14, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.42, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: '120px 110px' }}
      />
      <motion.rect
        x="79"
        y="78"
        width="82"
        height="4"
        rx="2"
        fill="#fff8bf"
        opacity="0.65"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.4, delay: 0.65 }}
        style={{ transformOrigin: '79px 80px' }}
      />

      {/* Sleek Teal Fountain Pen */}
      <motion.g
        initial={{ x: -30, y: -18, opacity: 0, rotate: -14 }}
        animate={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
        transition={{
          duration: 0.6,
          delay: 0.72,
          type: 'spring',
          stiffness: 180,
          damping: 16,
          ...transitionBase,
        }}
        style={{ transformOrigin: '58px 124px' }}
      >
        <g transform="rotate(14 58 106)">
          {/* Pen Body */}
          <rect x="52" y="66" width="10" height="58" rx="4" fill="#2d666c" />
          {/* Pen Clip */}
          <rect x="55.5" y="72" width="2.4" height="22" rx="1.2" fill="#8fd3c8" opacity="0.8" />
          {/* Pen Collar */}
          <rect x="51.5" y="114" width="11" height="4" rx="1.5" fill="#d9ee7d" />
          {/* Pen Nib */}
          <path d="M52.5 118 L57 134 L61.5 118 Z" fill="#1e3f44" />
          <circle cx="57" cy="124" r="1.2" fill="#d9ee7d" />
        </g>
      </motion.g>

      <defs>
        <linearGradient id="folderGoldGrad" x1="67" y1="54" x2="174" y2="154" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffea63" />
          <stop offset="100%" stopColor="#f5c93b" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function AppLoader({ message = 'Loading your workspace...', size = 180 }) {
  return (
    <div className="app-loader-wrap" role="status" aria-live="polite">
      <AnimatedLogoMark size={size} animateLoop />
      <p className="app-loader-text">{message}</p>
      <div className="app-loader-track" aria-hidden="true">
        <div className="app-loader-bar" />
      </div>
    </div>
  );
}

export default function SplashScreen({ onFinish }) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onFinish?.();
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [onFinish]);

  return (
    <motion.div
      className="splash-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      onClick={onFinish}
      title="Click to skip"
    >
      <div className="splash-inner">
        <AnimatedLogoMark size={320} />
        <motion.div
          className="splash-brand-text"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="splash-title">MyNotes</span>
          <span className="splash-tagline">Your study books, beautifully organized.</span>
          <div className="splash-loader-track" aria-hidden="true">
            <motion.div
              className="splash-loader-fill"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 2.1, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
