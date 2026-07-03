import { motion } from 'framer-motion';
import { Play, Star } from 'lucide-react';
import SectionShell from './SectionShell.jsx';
import { testimonials } from '../data/siteData.js';

export default function Testimonials() {
  return (
    <SectionShell
      id="testimonials"
      eyebrow="Customer testimonials"
      title="Proof that feels credible, premium, and demo-ready."
      copy="Video-style review cards, Google rating language, and client-logo signals help business owners trust the company before speaking to sales."
      className="bg-navy-950 text-white"
    >
      <div className="absolute inset-0 bg-solar-radial opacity-80" />
      <div className="relative grid gap-5 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <motion.article
            key={testimonial.name}
            className="glass rounded-lg p-6"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: index * 0.05 }}
          >
            <div className="mb-8 flex items-center justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-lg bg-white text-navy-950">
                <Play size={20} fill="currentColor" />
              </span>
              <span className="flex items-center gap-1 text-solar-500" aria-label={`${testimonial.rating} star review`}>
                {Array.from({ length: testimonial.rating }).map((_, star) => (
                  <Star key={star} size={16} fill="currentColor" />
                ))}
              </span>
            </div>
            <p className="text-lg leading-8 text-white/82">"{testimonial.text}"</p>
            <div className="mt-8 border-t border-white/14 pt-5">
              <h3 className="font-semibold">{testimonial.name}</h3>
              <p className="text-sm text-white/56">{testimonial.role}</p>
            </div>
          </motion.article>
        ))}
      </div>
      <div className="relative mt-10 flex flex-wrap items-center justify-center gap-3 text-sm text-white/62">
        {['Google 4.9/5', 'Tata Power Ready', 'Waaree Partner', 'Adani Solar Vendor', 'REC Experience'].map((logo) => (
          <span key={logo} className="rounded-lg border border-white/12 bg-white/8 px-4 py-3">{logo}</span>
        ))}
      </div>
    </SectionShell>
  );
}
