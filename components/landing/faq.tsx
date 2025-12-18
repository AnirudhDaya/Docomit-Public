'use client';

import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Does it work with any language?',
    answer: 'Yes, Docomit reads text, so it works with TypeScript, Python, Rust, Go, Java, and any other programming language. The AI analyzes the code structure and changes regardless of the language syntax.',
  },
  {
    question: 'Is my API key safe?',
    answer: 'Yes, your API key is stored locally in VS Code Secure Storage, which uses OS-level encryption. When you use BYOK mode, your key never leaves your machine—it goes directly from VS Code to the LLM provider (Google Gemini). We never see, store, or have access to your keys.',
  },
  {
    question: 'Can I customize the prompts?',
    answer: 'Absolutely. You can edit system prompts to change the tone, format, or style of generated commits and documentation. Want more technical language? Prefer emoji in commits? Just adjust the prompt templates in the settings.',
  },
  {
    question: 'How does file mapping work?',
    answer: 'Docomit uses intelligent pattern matching to map source files to documentation files. For example, if you have `src/auth.ts`, it automatically looks for `docs/auth.md`, `documentation/auth.md`, or `README.md` sections. You can also define custom mappings if your project has a unique structure.',
  },
  {
    question: 'Does it work with monorepos?',
    answer: 'Yes! Docomit is monorepo-aware. It analyzes your workspace structure and handles multiple packages intelligently, mapping each package\'s source files to its respective documentation.',
  },
];

export function FAQ() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-slate-950 to-black" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Frequently Asked <span className="text-blue-400">Questions</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Everything you need to know about Docomit.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div className="rounded-2xl bg-slate-900/50 backdrop-blur-xl border border-slate-800/50 p-8">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border-b border-slate-800/50 last:border-0"
                >
                  <AccordionTrigger className="text-left text-lg font-semibold text-white hover:text-blue-400 transition-colors py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-400 leading-relaxed pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-slate-400 mb-4">Still have questions?</p>
          <a
            href="https://github.com/AnirudhDaya/Docomit-Public/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors font-medium"
          >
            Open an issue on GitHub
            <svg
              className="w-4 h-4 ml-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
