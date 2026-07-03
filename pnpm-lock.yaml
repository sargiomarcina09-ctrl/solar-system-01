import { motion } from 'framer-motion';

export default function SectionShell({ id, eyebrow, title, copy, children, className = '' }) {
  return (
    <section id={id} className={`section-pad relative overflow-hidden ${className}`}>
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        {(eyebrow || title || copy) && (
          <motion.div
            className="mx-auto mb-12 max-w-3xl text-center md:mb-16"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            {eyebrow && <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-solar-600">{eyebrow}</p>}
            {title && <h2 className="text-balance text-3xl font-semibold tracking-tight text-navy-950 dark:text-white sm:text-5xl">{title}</h2>}
            {copy && <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">{copy}</p>}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
