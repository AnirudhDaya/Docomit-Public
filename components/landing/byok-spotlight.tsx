'use client';

import { motion } from 'framer-motion';
import { Key, Shield, Lock, Server, Eye, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ByokSpotlight() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-black" />

      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative rounded-3xl bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-blue-900/20 backdrop-blur-xl border border-blue-500/20 p-12 md:p-16 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5" />
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />

            <div className="relative">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
                  <Key className="w-4 h-4 text-blue-400" />
                  <span className="text-sm text-blue-300 font-medium">Bring Your Own Key</span>
                </div>

                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                  Enterprise-Grade Privacy
                  <br />
                  <span className="text-blue-400">for Individuals</span>
                </h2>

                <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                  Input your Gemini API key directly into VS Code secrets. We never see it, store it, or touch it.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {[
                  {
                    icon: Lock,
                    title: 'Locally Stored',
                    description: 'Keys stay in VS Code Secure Storage',
                  },
                  {
                    icon: Server,
                    title: 'Direct to LLM',
                    description: 'Your code goes straight to Gemini',
                  },
                  {
                    icon: Eye,
                    title: 'Zero Tracking',
                    description: 'We never see your code or keys',
                  },
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="text-center"
                    >
                      <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                        <Icon className="w-8 h-8 text-blue-400" />
                      </div>
                      <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                      <p className="text-sm text-slate-400">{item.description}</p>
                    </motion.div>
                  );
                })}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="rounded-2xl bg-black/30 border border-slate-800/50 p-8"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                      <Shield className="w-6 h-6 text-green-400" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">How BYOK Works</h3>
                    <p className="text-slate-400 leading-relaxed">
                      When you use your own API key, Docomit becomes a pure client-side tool. Your code analysis happens locally in VS Code, and requests go directly from your machine to Google's Gemini API. We're just the messenger—we never intercept, log, or store anything.
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    'API keys stored in VS Code Secure Storage',
                    'End-to-end encrypted communication',
                    'No intermediary servers involved',
                    'Full audit trail in your VS Code logs',
                  ].map((feature, index) => (
                    <motion.div
                      key={feature}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0" />
                      <span className="text-slate-300">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
                className="text-center mt-8"
              >
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
