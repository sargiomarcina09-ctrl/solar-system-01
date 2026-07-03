import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import SectionShell from './SectionShell.jsx';
import { faqs } from '../data/siteData.js';

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <SectionShell
      id="faq"
      eyebrow="FAQ"
      title="Answers that keep buyers moving toward a quote."
      copy="The accordion handles practical objections around roof area, payback, approvals, equipment, and maintenance."
    >
      <div className="mx-auto max-w-3xl divide-y divide-slate-200 overflow-hidden rounded-lg border border-slate-200 bg-white dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.055]">
        {faqs.map(([question, answer], index) => (
          <div key={question}>
            <button
              type="button"
              onClick={() => setOpen(open === index ? -1 : index)}
              className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left font-semibold sm:px-7"
              aria-expanded={open === index}
            >
              {question}
              <ChevronDown className={`shrink-0 transition ${open === index ? 'rotate-180 text-solar-600' : 'text-slate-400'}`} size={20} />
            </button>
            <AnimatePresence initial={false}>
              {open === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-6 leading-7 text-slate-600 dark:text-slate-300 sm:px-7">{answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
