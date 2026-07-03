import { Facebook, Instagram, Linkedin, MapPin, Phone, SunMedium } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_1fr_1fr]">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-white text-solar-600">
              <SunMedium size={23} />
            </span>
            <div>
              <p className="font-semibold tracking-[0.22em]">SURYAGRID</p>
              <p className="text-sm text-white/56">Premium Solar EPC</p>
            </div>
          </div>
          <p className="max-w-sm leading-7 text-white/66">High-conversion solar website experience crafted for residential, commercial, industrial, and government project demos.</p>
          <div className="mt-6 flex gap-3">
            {[Linkedin, Instagram, Facebook].map((Icon, index) => (
              <a key={index} href="https://example.com" className="grid h-10 w-10 place-items-center rounded-lg border border-white/12 text-white/70 transition hover:bg-white hover:text-navy-950" aria-label="Social link">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <h3 className="font-semibold">Quick navigation</h3>
            <div className="mt-4 grid gap-3 text-sm text-white/64">
              {[
                ['Why Us', '#why-us'],
                ['Calculator', '#calculator'],
                ['Services', '#services'],
                ['Projects', '#portfolio'],
                ['FAQ', '#faq']
              ].map(([item, href]) => (
                <a key={item} href={href} className="hover:text-white">
                  {item}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold">Business hours</h3>
            <div className="mt-4 grid gap-3 text-sm text-white/64">
              <span>Mon-Sat: 9:00 AM - 6:30 PM</span>
              <span>Sunday: Appointment only</span>
              <span>Emergency O&M: 24/7</span>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-lg border border-white/12 bg-white/8">
          <div className="flex items-center gap-3 border-b border-white/12 p-4">
            <MapPin size={18} className="text-solar-500" />
            <span className="text-sm text-white/72">Google Maps ready business location</span>
          </div>
          <div className="grid h-44 place-items-center bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,138,31,0.16))] text-center text-sm text-white/62">
            <div>
              <MapPin className="mx-auto mb-3 text-solar-500" size={28} />
              Embed real Google Map iframe here
            </div>
          </div>
          <a href="tel:+919876543210" className="flex items-center gap-3 p-4 text-sm font-semibold text-white">
            <Phone size={17} className="text-solar-500" />
            +91 98765 43210
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-sm text-white/46">Copyright 2026 SuryaGrid Solar. All rights reserved.</div>
    </footer>
  );
}
