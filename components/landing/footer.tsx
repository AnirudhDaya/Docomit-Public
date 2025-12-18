'use client';

import { Github, Twitter, AlertCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative py-12 border-t border-slate-800/50">
      <div className="absolute inset-0 bg-black" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-white mb-2">Docomit</h3>
              <p className="text-slate-400 text-sm mb-4">
                Keep your docs in sync with your code.
              </p>
              <p className="text-slate-500 text-sm">
                Built with Bun & TypeScript
              </p>
            </div>

            <div className="flex flex-col items-center gap-6">
              <div className="flex items-center gap-6">
                <a
                  href="https://github.com/AnirudhDaya/Docomit-Public"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group"
                >
                  <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://github.com/AnirudhDaya/Docomit-Public/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group"
                >
                  <AlertCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span>Issues</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-800/50">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
              <p>© 2025 Docomit. All rights reserved.</p>
              <div className="flex items-center gap-6">
                <a href="#" className="hover:text-slate-400 transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="hover:text-slate-400 transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="hover:text-slate-400 transition-colors">
                  Documentation
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
