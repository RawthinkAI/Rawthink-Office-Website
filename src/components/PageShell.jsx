import { motion } from 'framer-motion';

const variants = {
  home: {
    initial: { opacity: 0, y: 32, scale: 0.99 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -24, scale: 0.98 },
  },
  about: {
    initial: { opacity: 0, x: -42, rotate: -0.25 },
    animate: { opacity: 1, x: 0, rotate: 0 },
    exit: { opacity: 0, x: 36, rotate: 0.25 },
  },
  services: {
    initial: { opacity: 0, y: 50, filter: 'blur(8px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    exit: { opacity: 0, y: -30, filter: 'blur(8px)' },
  },
  contact: {
    initial: { opacity: 0, x: 55, scale: 0.98 },
    animate: { opacity: 1, x: 0, scale: 1 },
    exit: { opacity: 0, x: -44, scale: 0.98 },
  },
};

export default function PageShell({ variant = 'home', children }) {
  return (
    <motion.div
      variants={variants[variant]}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
