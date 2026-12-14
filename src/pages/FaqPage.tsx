import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { DownloadSection } from '../components/DownloadSection';
import { Reveal } from '../components/Reveal';
import { FAQ_ITEMS } from '../data/content';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  useDocumentMeta({
    title: 'FAQ',
    description:
      'Frequently asked questions about CreatorLENS, Android launch, iOS development, 4K, 60 FPS, custom .cube LUTs, and the Script Reader.',
    path: '/faq',
  });

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <>
      <section className="border-b border-[#27272F]/60 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A78BFA] uppercase">
              Frequently Asked Questions
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Clear answers before launch.
            </h1>
            <p className="mt-4 text-base text-[#A1A1AA] sm:text-lg">
              Everything you need to know about CreatorLENS, platform availability, and supported
              capabilities.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-3">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;

              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-2xl border border-[#27272F] bg-[#111116]"
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(index)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-base font-medium text-white transition-colors hover:bg-[#17171F]/60 sm:px-6 sm:py-5"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#A78BFA] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#27272F]/70 px-5 py-4 text-sm leading-relaxed text-[#A1A1AA] sm:px-6 sm:py-5 sm:text-base">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <DownloadSection />
    </>
  );
}
