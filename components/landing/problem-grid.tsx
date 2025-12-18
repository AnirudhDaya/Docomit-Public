'use client';

import { motion } from 'framer-motion';
import { AlertCircle, FileX, Lock } from 'lucide-react';

const problems = [
  {
    icon: AlertCircle,
    title: 'Vague Commits',
    description: '"Fixed bug" tells you nothing. Docomit writes semantic, descriptive messages.',
    gradient: 'from-red-500/10 to-orange-500/10',
    iconColor: 'text-red-400',
    borderColor: 'border-red-500/20',
  },
  {
    icon: FileX,
    title: 'Outdated Docs',
    description: 'Code changes, but docs stay old. Docomit updates markdown files instantly.',
    gradient: 'from-yellow-500/10 to-amber-500/10',
    iconColor: 'text-yellow-400',
    borderColor: 'border-yellow-500/20',
  },
  {
    icon: Lock,
    title: 'Privacy Fears',
    description: "Bring Your Own Key (BYOK) for total privacy.",
    gradient: 'from-blue-500/10 to-purple-500/10',
    iconColor: 'text-blue-400',
    borderColor: 'border-blue-500/20',
  },
];

export function ProblemGrid() {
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
            The Problems We <span className="text-blue-400">Solve</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Every developer faces these challenges. Docomit eliminates them.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <motion.div
                key={problem.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: 'easeOut',
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                  transition: {
                    type: 'spring',
                    stiffness: 320,
                    damping: 20,
                    mass: 0.4,
                  },
                }}
                className="group will-change-transform"
              >
                <div
                  className={`relative h-full rounded-2xl bg-gradient-to-b ${problem.gradient} backdrop-blur-md border ${problem.borderColor} p-8 transition-colors duration-200 hover:border-opacity-40`}
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent rounded-2xl" />

                  <div className="relative">
                    <div className={`w-14 h-14 rounded-xl bg-black/30 border ${problem.borderColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-7 h-7 ${problem.iconColor}`} />
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-4">
                      {problem.title}
                    </h3>

                    <p className="text-slate-400 leading-relaxed">
                      {problem.description}
                    </p>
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
