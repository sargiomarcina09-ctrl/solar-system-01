import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionShell from './SectionShell.jsx';

export default function BeforeAfter() {
  const [position, setPosition] = useState(58);

  return (
    <SectionShell
      id="before-after"
      eyebrow="Before / after"
      title="Turn unused rooftops into visible business assets."
      copy="A demo-friendly slider that lets prospects feel the transformation from idle roof to revenue-generating solar infrastructure."
      className="bg-slate-50 dark:bg-navy-900"
    >
      <motion.div
        className="mx-auto max-w-5xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-glass dark:border-white/10 dark:bg-white/[0.055]"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65 }}
      >
        <div className="relative h-[360px] sm:h-[520px]">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,#dce4ef_0%,#f8fafc_45%,#c8d1dc_100%)]">
            <div className="absolute inset-x-8 bottom-12 h-36 rounded-lg bg-slate-500/30 shadow-2xl" />
            <div className="absolute left-10 top-10 rounded-lg bg-white/70 px-4 py-2 text-sm font-semibold text-navy-950">Before</div>
          </div>
          <div className="absolute inset-0 overflow-hidden" style={{ width: `${position}%` }}>
            <img src="/images/solar-projects.webp" alt="Installed rooftop solar after transformation" className="h-full w-full max-w-none object-cover" loading="lazy" />
            <div className="absolute left-10 top-10 rounded-lg bg-navy-950/82 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md">After</div>
          </div>
          <div className="absolute bottom-0 top-0 w-1 bg-white shadow-2xl" style={{ left: `${position}%` }} />
          <input
            type="range"
            min="20"
            max="84"
            value={position}
            aria-label="Move before and after slider"
            onChange={(event) => setPosition(Number(event.target.value))}
            className="absolute inset-x-8 bottom-8 z-10 accent-solar-500"
          />
        </div>
      </motion.div>
    </SectionShell>
  );
}
