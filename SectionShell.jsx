import { ArrowRight, BadgeCheck, Calculator, Shield, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import AnimatedCounter from './AnimatedCounter.jsx';
import { stats } from '../data/siteData.js';

const badges = ['MNRE Compliant', 'ISO Process', 'BIS-Grade Equipment', '25-Year Performance'];

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden bg-navy-950 text-white">
      <img
        src="/images/solar-hero.webp"
        alt="Premium commercial rooftop solar installation at sunset"
        className="absolute inset-0 h-full w-full object-cover"
        width="1536"
        height="1024"
        fetchPriority="high"
      />
      <div className="hero-mask absolute inset-0" />
      <div className="premium-grid absolute inset-0 opacity-70" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col items-start justify-center px-5 pb-24 pt-32 sm:px-8 lg:pb-16 lg:pt-28">
        <div className="max-w-3xl">
          <motion.div
            className="mb-6 inline-flex items-center gap-2 rounded-lg border border-white/14 bg-white/10 px-3 py-2 text-sm text-white/82 backdrop-blur-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Sparkles size={16} className="text-solar-500" />
            Built for premium rooftop, EPC, and enterprise solar buyers
          </motion.div>
          <motion.h1
            className="text-balance text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: 'easeOut' }}
          >
            Solar that looks premium, performs harder, and pays for itself.
          </motion.h1>
          <motion.p
            className="mt-6 max-w-2xl text-lg leading-8 text-white/76 sm:text-xl"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: 'easeOut' }}
          >
            High-trust rooftop and EPC solar experiences for homes, businesses, industries, and public-sector projects across India.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: 'easeOut' }}
          >
            <a href="#lead" className="inline-flex items-center justify-center gap-2 rounded-lg bg-solar-500 px-6 py-4 font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-solar-600">
              Get Free Quote
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#calculator" className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/16 bg-white/10 px-6 py-4 font-semibold text-white backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white/16">
              <Calculator size={18} aria-hidden="true" />
              Calculate Savings
            </a>
          </motion.div>

          <motion.div
            className="mt-9 flex flex-wrap gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.36 }}
          >
            {badges.map((badge) => (
              <span key={badge} className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/8 px-3 py-2 text-sm text-white/78 backdrop-blur-lg">
                <BadgeCheck size={15} className="text-solar-500" aria-hidden="true" />
                {badge}
              </span>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="mt-10 grid gap-3 sm:grid-cols-2 md:grid-cols-4 lg:absolute lg:bottom-6 lg:left-auto lg:right-8 lg:mt-0 lg:w-[560px]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.48 }}
        >
          {stats.map((stat) => (
            <AnimatedCounter key={stat.label} {...stat} />
          ))}
        </motion.div>

        <motion.div
          className="absolute right-8 top-32 hidden max-w-[300px] rounded-lg border border-white/14 bg-white/10 p-5 shadow-glass backdrop-blur-2xl xl:block"
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.55 }}
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-solar-500 text-white">
              <Shield size={20} />
            </span>
            <div>
              <p className="font-semibold">Live quote desk</p>
              <p className="text-sm text-white/62">Response under 30 minutes</p>
            </div>
          </div>
          <div className="reveal-line pb-4 text-sm leading-7 text-white/72">Upload your bill during a demo and receive a boardroom-ready ROI snapshot.</div>
        </motion.div>
      </div>
    </section>
  );
}
