import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import SectionShell from './SectionShell.jsx';
import { processSteps } from '../data/siteData.js';

export default function ProcessTimeline() {
  return (
    <SectionShell
      id="process"
      eyebrow="Installation process"
      title="A boardroom-clean project flow from survey to lifetime support."
      copy="Designed to reassure premium homeowners, CFOs, plant heads, and government stakeholders that every stage is planned and accountable."
      className="bg-slate-50 dark:bg-navy-900"
    >
      <div className="relative rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.055] md:p-8">
        <div className="absolute left-8 right-8 top-[4.25rem] hidden h-px bg-gradient-to-r from-solar-500 via-slate-300 to-solar-500 md:block dark:via-white/20" />
        <div className="grid gap-4 md:grid-cols-6">
          {processSteps.map((step, index) => (
            <motion.div
              key={step}
              className="relative rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-navy-950/70"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <span className="mb-5 grid h-12 w-12 place-items-center rounded-lg bg-navy-950 text-solar-500 dark:bg-white dark:text-solar-600">
                <CheckCircle2 size={23} />
              </span>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">0{index + 1}</p>
              <h3 className="mt-1 font-semibold">{step}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
