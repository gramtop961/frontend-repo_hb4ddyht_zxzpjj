import Spline from '@splinetool/react-spline';

export default function HeroSection() {
  return (
    <section className="relative bg-[#0B0F1A] text-[#E6EDF6] pt-24" aria-label="Hero">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center py-16">
          {/* Left: Copy */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1C2433] bg-[#0F1422]/70 px-3 py-1 text-xs text-[#A1AEBD]">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-cyan-400" />
              Cinematic Dark Momentum
            </div>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight">
              Infrastructure for credible, intelligent finance.
            </h1>
            <p className="mt-5 text-[#A1AEBD] max-w-xl">
              Xendaya builds secure, interoperable rails for institutions and advanced users.
              Precision-crafted systems, not hype.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#signup"
                className="inline-flex items-center justify-center px-5 py-3 rounded-full text-sm font-medium text-slate-900 bg-gradient-to-r from-cyan-400 via-teal-400 to-violet-500 shadow-[0_10px_30px_-12px_rgba(47,214,227,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                Request early access
              </a>
              <a
                href="#how"
                className="inline-flex items-center justify-center px-5 py-3 rounded-full text-sm font-medium text-[#E6EDF6] border border-[#1C2433] bg-[#0F1422]/70 hover:bg-[#111827] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                How it works
              </a>
            </div>
          </div>

          {/* Right: Visual Pane (Spline) */}
          <div className="relative h-[420px] sm:h-[520px] lg:h-[560px] rounded-2xl border border-[#1C2433] overflow-hidden bg-[#0E1117]">
            <div className="absolute inset-0">
              <Spline
                scene="https://prod.spline.design/Gt5HUob8aGDxOUep/scene.splinecode"
                style={{ width: '100%', height: '100%' }}
              />
            </div>
            {/* Subtle gradient overlays that don't block interaction */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(15,20,34,0.15),rgba(11,15,26,0.85))]" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B0F1A] to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
