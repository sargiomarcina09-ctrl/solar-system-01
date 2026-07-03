import { motion } from 'framer-motion';
import SectionShell from './SectionShell.jsx';
import { services } from '../data/siteData.js';

export default function Services() {
  return (
    <SectionShell
      id="services"
      eyebrow="Our services"
      title="One premium solar partner for every site type."
      copy="Residential, commercial, industrial, agriculture, public infrastructure, and long-term maintenance programs are packaged into clear, high-trust offerings."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.article
              key={service.title}
              className="rounded-lg border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-6 transition hover:-translate-y-1 hover:border-solar-500/40 dark:border-white/10 dark:from-white/[0.07] dark:to-white/[0.03]"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.52, delay: index * 0.035 }}
            >
              <Icon className="mb-8 text-solar-600" size={30} />
              <h3 className="text-lg font-semibold">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{service.text}</p>
            </motion.article>
          );
        })}
      </div>
    </SectionShell>
  );
}
