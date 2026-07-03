import { motion } from 'framer-motion';
import { BatteryCharging, IndianRupee, Leaf, ShieldCheck, TrendingUp, Zap } from 'lucide-react';
import SectionShell from './SectionShell.jsx';

const benefits = [
  [IndianRupee, 'Lower Opex', 'Convert monthly electricity spend into owned infrastructure.'],
  [TrendingUp, 'Higher Asset Value', 'Premium solar improves operating efficiency and business perception.'],
  [ShieldCheck, 'Energy Resilience', 'Hybrid-ready designs protect critical loads and uptime.'],
  [Leaf, 'ESG Impact', 'Visible carbon reduction for boards, tenders, and public reporting.'],
  [BatteryCharging, 'Storage Ready', 'Plan now for batteries, EV charging, and future energy needs.'],
  [Zap, 'Smart Monitoring', 'Track generation, savings, and faults from a live dashboard.']
];

export default function BenefitsInfographic() {
  return (
    <SectionShell
      id="benefits"
      eyebrow="Solar benefits"
      title="A concise infographic for business-case conversations."
      copy="Designed for demos where owners, CFOs, and facility teams need to understand value quickly."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {benefits.map(([Icon, title, text], index) => (
          <motion.div
            key={title}
            className="rounded-lg border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.055]"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.04 }}
          >
            <div className="mb-6 flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-lg bg-solar-500 text-white">
                <Icon size={22} />
              </span>
              <h3 className="text-lg font-semibold">{title}</h3>
            </div>
            <p className="leading-7 text-slate-600 dark:text-slate-300">{text}</p>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}
