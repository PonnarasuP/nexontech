import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Reveal } from './Motion';

const FAQS = [
  {
    question: 'How are pricing and rollout timelines decided?',
    answer:
      'Every automation tool, test framework, and billing system is tailored to your workflow size, branch count, and hardware setup. Reach out via WhatsApp or the contact form to ask for a free demo and receive a custom rollout plan and quote.',
  },
  {
    question: 'Which industries does NexonTech Solutions serve?',
    answer:
      'We work across small-scale industries (SSI), MSMEs, manufacturing plants, supermarket and retail chains, enterprise embedded engineering teams, and active trading desks across India.',
  },
  {
    question: 'Can you automate our existing Excel spreadsheets without forcing a new ERP?',
    answer:
      'Yes. Using Power Query, VBA, Office Scripts, and Python OpenPyXL, we automate data ingestion, reconciliation, payroll, BOM costing, and Tally dashboards while keeping your familiar Excel layouts locked and error-free.',
  },
  {
    question: 'Do you support on-site and remote embedded software test automation?',
    answer:
      'Yes. We design modular Python, Pytest, and Robot Framework test harnesses for SIL simulation, CAN/LIN/UART/SPI communication, firmware flashing, and Hardware-in-the-Loop (HIL) production rigs.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-20 lg:py-24 border-b border-[#DCDFE6] dark:border-[#222630]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal direction="left" className="lg:col-span-4">
            <p className="text-sm font-medium text-[#2D7A00] dark:text-[#A3FF12] mb-2">
              Common Questions
            </p>
            <h2 className="font-display font-bold tracking-tight text-[#111318] dark:text-[#F5F7FA] text-3xl lg:text-[2.25rem] leading-[1.12]">
              Answers before you book a demo.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
              Still have a specific technical or hardware question? Reach out directly on WhatsApp or email.
            </p>
          </Reveal>

          <Reveal delay={90} className="lg:col-span-8 divide-y divide-[#DCDFE6] dark:divide-[#262A33] border-y border-[#DCDFE6] dark:border-[#262A33]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <h3 className="font-display font-semibold text-base sm:text-lg text-[#111318] dark:text-[#F5F7FA] group-hover:text-[#2D7A00] dark:group-hover:text-[#A3FF12] transition-colors">
                      {item.question}
                    </h3>
                    <ChevronDown
                      className={`w-5 h-5 text-[#525866] dark:text-[#9CA3AF] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#2D7A00] dark:text-[#A3FF12]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="nt-faq-in pb-5 text-sm sm:text-[15px] leading-relaxed text-[#454B57] dark:text-[#B4BBC8] max-w-[65ch]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
