'use client';

import { motion } from 'framer-motion';
import { Brain, FolderTree, Shield } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'Smart Context Fusion',
    description: "We don't just read the diff. Docomit analyzes your source code, the git delta, and your existing documentation to write updates that sound like *you* wrote them.",
    gradient: 'from-blue-600 to-purple-600',
  },
  {
    icon: FolderTree,
    title: 'Intelligent File Mapping',
    description: 'Zero config required. Docomit detects your project structure and maps source files to their documentation counterparts automatically. `src/auth.ts` changes? `docs/auth.md` gets updated.',
    gradient: 'from-purple-600 to-pink-600',
  },
  {
    icon: Shield,
    title: 'Privacy First Architecture',
    description: "Your code, your keys. Use our free tier or plug in your own Google Gemini API key. Your code never hits our servers when you BYOK—it goes straight from VS Code to the LLM.",
    gradient: 'from-pink-600 to-blue-600',
  },
];

export function Features() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-black" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Built Different, <span className="text-blue-400">Built Better</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Three core features that make Docomit the most intelligent documentation tool.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto space-y-24">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
              >
                <div className="flex-1">
                  <div className="relative rounded-2xl bg-slate-900/50 backdrop-blur-xl border border-slate-800/50 p-12 group hover:border-slate-700/50 transition-all duration-300">
                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-5 rounded-2xl group-hover:opacity-10 transition-opacity duration-300`} />

                    <div className="relative">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6`}
                      >
                        <Icon className="w-10 h-10 text-white" />
                      </motion.div>

                      <h3 className="text-3xl font-bold text-white mb-4">
                        {feature.title}
                      </h3>

                      <p className="text-lg text-slate-400 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="relative rounded-2xl bg-slate-900/30 backdrop-blur-xl border border-slate-800/30 p-8 aspect-square flex items-center justify-center">
                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-10 rounded-2xl`} />

                    <motion.div
                      animate={{
                        scale: [1, 1.05, 1],
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="relative"
                    >
                      <div className={`w-48 h-48 rounded-3xl bg-gradient-to-br ${feature.gradient} opacity-20 blur-2xl`} />
                      <div className={`absolute inset-8 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-40`} />
                      <Icon className={`absolute inset-0 m-auto w-24 h-24 text-white/80`} />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
