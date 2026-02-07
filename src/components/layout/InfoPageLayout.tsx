import { Link } from "react-router-dom";
import { Button } from "../ui/Button";

interface InfoPageLayoutProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function InfoPageLayout({ title, subtitle, children }: InfoPageLayoutProps) {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(6,182,212,0.02)_25%,rgba(6,182,212,0.02)_26%,transparent_27%,transparent_74%,rgba(6,182,212,0.02)_75%,rgba(6,182,212,0.02)_76%,transparent_77%,transparent)] bg-[length:50px_50px]" />

      <div className="relative">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-black/80 backdrop-blur-xl border-b border-cyan-500/30">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <Link to="/">
                <div>
                  <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">
                    AETHER
                  </h1>
                  <p className="text-xs text-zinc-500 mt-0.5">Commerce Engine</p>
                </div>
              </Link>
              <Link to="/">
                <Button variant="ghost">
                  <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Back to Shop
                </Button>
              </Link>
            </div>
          </div>
        </header>

        {/* Hero */}
        <div className="bg-gradient-to-b from-cyan-500/10 to-transparent border-b border-cyan-500/20">
          <div className="container mx-auto px-6 py-16">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{title}</h1>
            {subtitle && <p className="text-xl text-zinc-400 max-w-2xl">{subtitle}</p>}
          </div>
        </div>

        {/* Content */}
        <main className="container mx-auto px-6 py-12">
          <div className="max-w-4xl">
            {children}
          </div>
        </main>

        {/* Simple Footer */}
        <footer className="border-t border-cyan-500/30 bg-zinc-900/50 backdrop-blur-xl mt-20">
          <div className="container mx-auto px-6 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-zinc-500">
                © 2025 Aether Commerce Engine. All rights reserved.
              </p>
              <div className="flex gap-6 text-sm text-zinc-400">
                <Link to="/privacy" className="hover:text-cyan-400 transition-colors">Privacy</Link>
                <Link to="/terms" className="hover:text-cyan-400 transition-colors">Terms</Link>
                <Link to="/contact" className="hover:text-cyan-400 transition-colors">Contact</Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
