import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Building2, X } from 'lucide-react';
import SectionShell from './SectionShell.jsx';
import { projects } from '../data/siteData.js';

export default function Portfolio() {
  const [active, setActive] = useState(null);

  return (
    <SectionShell
      id="portfolio"
      eyebrow="Portfolio"
      title="A premium project gallery built to start serious conversations."
      copy="Each card is structured for high-intent demos: capacity, segment, location, savings, and enough polish to make buyers imagine their own project."
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {projects.map((project, index) => (
          <motion.button
            key={project.title}
            type="button"
            onClick={() => setActive(project)}
            className="group relative min-h-[360px] overflow-hidden rounded-lg text-left text-white shadow-glass"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: index * 0.05 }}
          >
            <img src="/images/solar-projects.webp" alt="" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" loading="lazy" width="1536" height="1024" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/46 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <span className="mb-3 inline-flex items-center gap-2 rounded-lg bg-white/12 px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] backdrop-blur-lg">
                <Building2 size={14} />
                {project.type}
              </span>
              <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
              <div className="mt-4 grid grid-cols-2 gap-2 text-sm text-white/74">
                <span>{project.capacity}</span>
                <span>{project.location}</span>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-white/14 pt-4 text-sm">
                <span>{project.impact}</span>
                <ArrowUpRight size={18} className="text-solar-500 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {active && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-navy-950/78 p-4 backdrop-blur-md" role="dialog" aria-modal="true">
          <motion.div
            className="w-full max-w-3xl overflow-hidden rounded-lg bg-white text-navy-950 shadow-glass dark:bg-navy-900 dark:text-white"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.24 }}
          >
            <div className="relative h-72">
              <img src="/images/solar-projects.webp" alt={active.title} className="h-full w-full object-cover" />
              <button type="button" onClick={() => setActive(null)} aria-label="Close project details" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-lg bg-white/88 text-navy-950">
                <X size={20} />
              </button>
            </div>
            <div className="p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-solar-600">{active.type}</p>
              <h3 className="mt-2 text-3xl font-semibold tracking-tight">{active.title}</h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <Metric label="Capacity" value={active.capacity} />
                <Metric label="Location" value={active.location} />
                <Metric label="Impact" value={active.impact} />
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </SectionShell>
  );
}

function Metric({ label, value }) {
  return (
    <div className="rounded-lg border border-slate-200 p-4 dark:border-white/10">
      <p className="text-xs uppercase tracking-[0.22em] text-slate-500">{label}</p>
      <p className="mt-2 font-semibold">{value}</p>
    </div>
  );
}
