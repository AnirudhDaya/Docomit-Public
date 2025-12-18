'use client client';

import { motion } from 'framer-motion';
import { GitBranch, Sparkles, CheckCircle, ArrowDown } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: GitBranch,
    title: 'Stage Your Changes',
    description: 'Stage your changes in VS Code just like you normally would.',
  },
  {
    number: '02',
    icon: Sparkles,
    title: 'Generate with AI',
    description: 'Click "Generate Commit" or "Update Docs" in the sidebar.',
  },
  {
    number: '03',
    icon: CheckCircle,
    title: 'Review & Confirm',
    description: "Review the AI's output and confirm. That's it.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-slate-950 to-black" />

      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            How It <span className="text-blue-400">Works</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Three simple steps to transform your workflow.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === steps.length - 1;

            return (
              <div key={step.number} className="relative">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                    <div className="flex-shrink-0">
                      <div className="relative">
                        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                          <Icon className="w-12 h-12 text-white" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-lg bg-black border border-blue-500/50 flex items-center justify-center">
                          <span className="text-xs font-bold text-blue-400">{step.number}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex-1">
                      <div className="rounded-2xl bg-slate-900/50 backdrop-blur-xl border border-slate-800/50 p-8 hover:border-slate-700/50 transition-all duration-300">
                        <h3 className="text-2xl font-bold text-white mb-3">
                          {step.title}
                        </h3>
                        <p className="text-lg text-slate-400 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {!isLast && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.2 + 0.3 }}
                    viewport={{ once: true }}
                    className="flex justify-center my-8 md:my-12"
                  >
                    <div className="flex flex-col items-center gap-2">
                      <ArrowDown className="w-6 h-6 text-blue-400 animate-bounce" />
                      <div className="w-px h-8 bg-gradient-to-b from-blue-400/50 to-transparent" />
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-green-500/10 border border-green-500/20">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <span className="text-green-300 font-medium">No complex setup. No configuration files.</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
