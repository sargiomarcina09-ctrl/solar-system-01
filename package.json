import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { IndianRupee, TrendingUp, Zap } from 'lucide-react';
import SectionShell from './SectionShell.jsx';

const formatMoney = (value) =>
  new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
    style: 'currency',
    currency: 'INR'
  }).format(value);

export default function SavingsCalculator() {
  const [bill, setBill] = useState(45000);
  const [tariff, setTariff] = useState(9);

  const results = useMemo(() => {
    const monthlyUnits = bill / tariff;
    const systemSize = Math.max(2, monthlyUnits / 120);
    const annualSavings = bill * 12 * 0.82;
    const projectCost = systemSize * 56000;
    const payback = projectCost / annualSavings;
    const roi = (annualSavings / projectCost) * 100;
    return { systemSize, annualSavings, payback, roi, projectCost };
  }, [bill, tariff]);

  return (
    <SectionShell
      id="calculator"
      eyebrow="Solar savings calculator"
      title="Make the economics obvious in under 30 seconds."
      copy="A simple demo-ready estimator for monthly bill impact, ideal system size, yearly savings, ROI, and payback period."
      className="bg-slate-50 dark:bg-navy-900"
    >
      <div className="grid items-stretch gap-6 lg:grid-cols-[0.92fr_1.08fr]">
        <motion.div
          className="rounded-lg bg-navy-950 p-6 text-white shadow-glow dark:bg-white/[0.065]"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <div className="mb-8 flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-lg bg-solar-500">
              <IndianRupee size={24} />
            </span>
            <div>
              <h3 className="text-xl font-semibold">Live estimate</h3>
              <p className="text-sm text-white/62">Optimized for Indian rooftop tariffs</p>
            </div>
          </div>

          <label className="block">
            <span className="mb-3 block text-sm font-medium text-white/76">Monthly electricity bill</span>
            <input
              type="range"
              min="5000"
              max="500000"
              step="5000"
              value={bill}
              onChange={(event) => setBill(Number(event.target.value))}
              className="w-full accent-solar-500"
            />
            <span className="mt-3 block text-3xl font-semibold">{formatMoney(bill)}</span>
          </label>

          <label className="mt-8 block">
            <span className="mb-3 block text-sm font-medium text-white/76">Average tariff per unit</span>
            <input
              type="range"
              min="5"
              max="14"
              step="0.5"
              value={tariff}
              onChange={(event) => setTariff(Number(event.target.value))}
              className="w-full accent-solar-500"
            />
            <span className="mt-3 block text-2xl font-semibold">Rs {tariff.toFixed(1)} / kWh</span>
          </label>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ['Estimated system size', `${results.systemSize.toFixed(1)} kW`, Zap],
            ['Annual savings', formatMoney(results.annualSavings), IndianRupee],
            ['ROI', `${results.roi.toFixed(1)}%`, TrendingUp],
            ['Payback period', `${results.payback.toFixed(1)} years`, TrendingUp]
          ].map(([label, value, Icon], index) => (
            <motion.div
              key={label}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.055]"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.05 }}
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</span>
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-solar-500/12 text-solar-600">
                  <Icon size={20} />
                </span>
              </div>
              <div className="text-3xl font-semibold tracking-tight">{value}</div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-r from-solar-500 to-amber-300" style={{ width: `${Math.min(92, 46 + index * 13)}%` }} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
