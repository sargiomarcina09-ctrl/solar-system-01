import { motion } from 'framer-motion';
import SectionShell from './SectionShell.jsx';
import { features } from '../data/siteData.js';

export default function FeatureGrid() {
  return (
    <SectionShell
      id="why-us"
      eyebrow="Why choose us"
      title="Premium engineering, predictable returns, and a service experience buyers trust."
      copy="Every section of the business, from survey to support, is designed for decision-makers who care about reliability, aesthetics, compliance, and clean ROI."
      className="bg-white dark:bg-navy-950"
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.article
              key={feature.title}
              className="group rounded-lg border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-solar-500/40 hover:shadow-glass dark:border-white/10 dark:bg-white/[0.055]"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, delay: index * 0.04 }}
            >
              <div className="mb-6 flex h-[52px] w-[52px] items-center justify-center rounded-lg bg-navy-950 text-solar-500 transition group-hover:bg-solar-500 group-hover:text-white dark:bg-white/10">
                <Icon size={25} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold tracking-tight">{feature.title}</h3>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{feature.text}</p>
            </motion.article>
          );
        })}
      </div>
    </SectionShell>
  );
}
