import { Calculator, MessageCircle, Phone } from 'lucide-react';

export default function FloatingActions() {
  return (
    <>
      <div className="fixed bottom-5 right-5 z-40 hidden flex-col gap-3 md:flex">
        <a href="https://wa.me/919876543210?text=I%20want%20a%20solar%20quote" className="grid h-12 w-12 place-items-center rounded-lg bg-emerald-500 text-white shadow-glass transition hover:-translate-y-1" aria-label="Open WhatsApp">
          <MessageCircle size={22} />
        </a>
        <a href="tel:+919876543210" className="grid h-12 w-12 place-items-center rounded-lg bg-navy-950 text-white shadow-glass transition hover:-translate-y-1 dark:bg-white dark:text-navy-950" aria-label="Call solar advisor">
          <Phone size={21} />
        </a>
      </div>
      <div className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-2 gap-2 md:hidden">
        <a href="#calculator" className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-950 px-4 py-3 text-sm font-semibold text-white shadow-glass">
          <Calculator size={17} />
          Savings
        </a>
        <a href="#lead" className="inline-flex items-center justify-center gap-2 rounded-lg bg-solar-500 px-4 py-3 text-sm font-semibold text-white shadow-glow">
          <Phone size={17} />
          Free Quote
        </a>
      </div>
    </>
  );
}
