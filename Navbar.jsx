import { Bot, Sparkles } from 'lucide-react';
import { useState } from 'react';

export default function ChatbotBubble() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 left-5 z-40 hidden md:block">
      {open && (
        <div className="mb-3 w-80 rounded-lg border border-slate-200 bg-white p-4 text-navy-950 shadow-glass dark:border-white/10 dark:bg-navy-900 dark:text-white">
          <div className="mb-3 flex items-center gap-2">
            <Sparkles size={17} className="text-solar-600" />
            <p className="font-semibold">AI solar assistant</p>
          </div>
          <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">Placeholder ready for chat automation, bill capture, subsidy questions, and quote qualification.</p>
          <button type="button" className="mt-4 w-full rounded-lg bg-solar-500 px-4 py-3 text-sm font-semibold text-white">Start qualification</button>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="grid h-12 w-12 place-items-center rounded-lg bg-white text-navy-950 shadow-glass transition hover:-translate-y-1 dark:bg-solar-500 dark:text-white"
        aria-label="Open AI solar assistant"
      >
        <Bot size={22} />
      </button>
    </div>
  );
}
