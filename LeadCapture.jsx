import { motion } from 'framer-motion';
import { Award, BadgeCheck, FileCheck2, ShieldCheck } from 'lucide-react';
import SectionShell from './SectionShell.jsx';

const certs = [
  [BadgeCheck, 'MNRE', 'Subsidy and standards readiness'],
  [Award, 'ISO', 'Documented quality process'],
  [ShieldCheck, 'BIS', 'Safety-grade components'],
  [FileCheck2, 'Vendor', 'OEM warranty alignment']
];

export default function Certifications() {
  return (
    <SectionShell
      id="certifications"
      eyebrow="Certifications"
      title="Compliance signals that reduce buyer hesitation."
      copy="Certification cards are designed for quick scanning in a sales meeting, helping prospects see that quality and documentation are not afterthoughts."
      className="bg-slate-50 dark:bg-navy-900"
    >
      <div className="grid gap-4 md:grid-cols-4">
        {certs.map(([Icon, title, text], index) => (
          <motion.div
            key={title}
            className="rounded-lg border border-slate-200 bg-white p-6 text-center dark:border-white/10 dark:bg-white/[0.055]"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
          >
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-lg bg-navy-950 text-solar-500 dark:bg-white">
              <Icon size={26} />
            </span>
            <h3 className="mt-5 text-xl font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{text}</p>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}
