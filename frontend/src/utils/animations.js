import { theme } from '../styles/theme';

const { easing, timings } = theme.animations;

export const animations = {
  fadeUp: {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0, transition: { duration: timings.base, ease: easing } },
    exit: { opacity: 0, y: -20, transition: { duration: timings.fast, ease: easing } }
  },
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: timings.base, ease: easing } },
    exit: { opacity: 0, transition: { duration: timings.fast, ease: easing } }
  },
  staggerContainer: {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  },
  pageTransition: {
    initial: { opacity: 0, scale: 0.98, filter: 'blur(10px)' },
    animate: { opacity: 1, scale: 1, filter: 'blur(0px)', transition: { duration: timings.slow, ease: easing } },
    exit: { opacity: 0, scale: 1.02, filter: 'blur(10px)', transition: { duration: timings.fast, ease: easing } }
  },
  floatingAnimation: {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 4,
        ease: "easeInOut",
        repeat: Infinity
      }
    }
  },
  glowPulse: {
    animate: {
      boxShadow: [
        `0 0 0px ${theme.colors.accent.neonBlue}`,
        `0 0 20px ${theme.colors.accent.neonBlue}`,
        `0 0 0px ${theme.colors.accent.neonBlue}`
      ],
      transition: {
        duration: 2,
        ease: "easeInOut",
        repeat: Infinity
      }
    }
  },
  sidebarReveal: {
    initial: { x: -300, opacity: 0 },
    animate: { x: 0, opacity: 1, transition: { duration: timings.slow, ease: easing } },
    exit: { x: -300, opacity: 0, transition: { duration: timings.base, ease: easing } }
  },
  dashboardReveal: {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0, transition: { duration: timings.slow, ease: easing, staggerChildren: 0.2 } }
  },
  loadingReveal: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1, transition: { duration: timings.base, ease: easing } },
    exit: { opacity: 0, scale: 1.1, filter: 'blur(5px)', transition: { duration: timings.fast, ease: easing } }
  },
  hoverLift: {
    whileHover: { y: -5, transition: { duration: timings.fast, ease: easing } },
    whileTap: { y: 0, scale: 0.98 }
  }
};
