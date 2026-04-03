import { motion } from 'framer-motion';

export default function FancyCard({ title, text, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ delay: index * 0.08, duration: 0.45 }}
      whileHover={{ y: -10, rotateX: 5, rotateY: -5, scale: 1.03 }}
      className="group rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-glow transition duration-500 card-hover"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-lg font-semibold text-accent transition duration-300 group-hover:scale-110 group-hover:rotate-6">
        0{index + 1}
      </div>
      <h3 className="text-xl font-bold text-text">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-text/70">{text}</p>
    </motion.article>
  );
}
