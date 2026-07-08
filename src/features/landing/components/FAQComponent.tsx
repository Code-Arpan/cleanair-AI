import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How does reporting work?",
    answer: "Simply snap a photo of the environmental hazard, allow location access, and submit. Our AI will automatically categorize the issue and route it to the appropriate municipal department."
  },
  {
    question: "How is AI used in CleanAir?",
    answer: "AI analyzes uploaded photos to identify hazards (like illegal dumping or burning), estimates severity, and routes the ticket. It also generates real-time health advisories based on local AQI data."
  },
  {
    question: "Who verifies the reports?",
    answer: "While AI does the initial triage, municipal response officers manually review and verify each report before dispatching a cleanup or response team."
  },
  {
    question: "Is my personal data and location safe?",
    answer: "Yes. Your location is only used to pin the incident on the municipality map. Personal details are securely stored and only accessible to authorized city officials."
  }
];

export function FAQComponent() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div 
                key={i} 
                className={`border rounded-2xl overflow-hidden transition-colors ${isOpen ? 'border-emerald-200 bg-emerald-50/30' : 'border-slate-200 bg-white'}`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="font-medium text-slate-900">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-6 pb-4 text-slate-600 leading-relaxed">
                        {faq.answer}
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
  );
}
