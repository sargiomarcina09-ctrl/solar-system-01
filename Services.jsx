import { motion } from 'framer-motion';
import { ArrowRight, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import SectionShell from './SectionShell.jsx';

export default function LeadCapture() {
  return (
    <SectionShell
      id="lead"
      eyebrow="Lead capture"
      title="Convert the demo into a quote request before attention fades."
      copy="The enquiry form is Google Sheets integration ready and paired with WhatsApp, live quote request, and direct calling routes."
      className="bg-slate-50 dark:bg-navy-900"
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_0.86fr]">
        <motion.form
          className="rounded-lg border border-slate-200 bg-white p-6 shadow-glass dark:border-white/10 dark:bg-white/[0.055] sm:p-8"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          onSubmit={(event) => event.preventDefault()}
          data-google-sheets-ready="true"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" placeholder="Aarav Sharma" />
            <Field label="Phone number" placeholder="+91 98765 43210" type="tel" />
            <Field label="Monthly bill" placeholder="Rs 45,000" />
            <Field label="Project type" as="select" options={['Residential', 'Commercial', 'Industrial', 'Government']} />
          </div>
          <label className="mt-4 block">
            <span className="mb-2 block text-sm font-medium text-slate-600 dark:text-slate-300">Project notes</span>
            <textarea className="min-h-32 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-solar-500 focus:ring-4 focus:ring-solar-500/12 dark:border-white/10 dark:bg-navy-950/60" placeholder="Roof area, location, sanctioned load, or timeline" />
          </label>
          <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-solar-500 px-6 py-4 font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-solar-600 sm:w-auto">
            Request live quote
            <Send size={18} />
          </button>
        </motion.form>

        <motion.aside
          className="rounded-lg bg-navy-950 p-6 text-white shadow-glow sm:p-8"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.1 }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-solar-500">Quote desk</p>
          <h3 className="mt-3 text-3xl font-semibold tracking-tight">Talk to a solar advisor today.</h3>
          <p className="mt-4 leading-7 text-white/70">Share a bill, roof photo, or project location. The team can return a clean savings estimate, system size, and next step plan.</p>
          <div className="mt-8 grid gap-3">
            <Contact icon={Phone} label="Call" value="+91 98765 43210" href="tel:+919876543210" />
            <Contact icon={MessageCircle} label="WhatsApp" value="Start chat" href="https://wa.me/919876543210?text=I%20want%20a%20solar%20quote" />
            <Contact icon={Mail} label="Email" value="hello@suryagrid.example" href="mailto:hello@suryagrid.example" />
            <Contact icon={MapPin} label="Coverage" value="India-wide EPC and rooftop projects" />
          </div>
          <a href="#calculator" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-solar-500">
            Run savings calculator
            <ArrowRight size={16} />
          </a>
        </motion.aside>
      </div>
    </SectionShell>
  );
}

function Field({ label, placeholder, type = 'text', as, options }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-600 dark:text-slate-300">{label}</span>
      {as === 'select' ? (
        <select className="h-12 w-full rounded-lg border border-slate-200 bg-white px-4 outline-none transition focus:border-solar-500 focus:ring-4 focus:ring-solar-500/12 dark:border-white/10 dark:bg-navy-950/60">
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : (
        <input type={type} placeholder={placeholder} className="h-12 w-full rounded-lg border border-slate-200 bg-white px-4 outline-none transition focus:border-solar-500 focus:ring-4 focus:ring-solar-500/12 dark:border-white/10 dark:bg-navy-950/60" />
      )}
    </label>
  );
}

function Contact({ icon: Icon, label, value, href }) {
  const content = (
    <span className="flex items-center gap-4 rounded-lg border border-white/12 bg-white/8 p-4 transition hover:bg-white/12">
      <span className="grid h-10 w-10 place-items-center rounded-lg bg-solar-500 text-white">
        <Icon size={20} />
      </span>
      <span>
        <span className="block text-xs uppercase tracking-[0.2em] text-white/48">{label}</span>
        <span className="font-semibold">{value}</span>
      </span>
    </span>
  );

  return href ? <a href={href}>{content}</a> : content;
}
