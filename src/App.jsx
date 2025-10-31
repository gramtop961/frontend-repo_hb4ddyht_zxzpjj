import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import MetricsStrip from './components/MetricsStrip.jsx';
import PillarsSection from './components/PillarsSection.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0F1A] text-[#E6EDF6] antialiased">
      <Navbar />
      <main>
        <HeroSection />
        <MetricsStrip />
        <PillarsSection />
        <footer className="border-t border-[#1C2433] bg-[#0E1117]" id="signup">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
            <div className="max-w-2xl">
              <h3 className="text-xl font-semibold tracking-tight">Get updates</h3>
              <p className="mt-2 text-[#A1AEBD]">
                Join the private list for early notices. We’ll keep it concise.
              </p>
              <form
                className="mt-6 flex flex-col sm:flex-row gap-3"
                onSubmit={(e) => e.preventDefault()}
                aria-label="Signup form"
              >
                <input
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="flex-1 rounded-lg border border-[#1C2433] bg-[#0F1422] px-4 py-3 text-sm text-[#E6EDF6] placeholder-[#6B7A90] focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  aria-label="Email address"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-lg text-sm font-medium text-slate-900 bg-gradient-to-r from-cyan-400 via-teal-400 to-violet-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  Request access
                </button>
              </form>
              <p className="mt-3 text-xs text-[#6B7A90]">No spam. Unsubscribe anytime.</p>
            </div>
            <div className="mt-10 text-xs text-[#6B7A90]">© {new Date().getFullYear()} Xendaya LLC. All rights reserved.</div>
          </div>
        </footer>
      </main>
    </div>
  );
}
