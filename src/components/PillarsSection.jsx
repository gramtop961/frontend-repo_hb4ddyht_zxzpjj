import { Shield, Layers, Radar, Globe } from 'lucide-react';

const pillars = [
  {
    icon: Shield,
    title: 'Security by design',
    body:
      'Zero-trust primitives, audited components, and strict access boundaries for institutional-grade assurance.',
  },
  {
    icon: Layers,
    title: 'Composability',
    body:
      'Modular services that snap together across ledgers and data planes with clean, typed contracts.',
  },
  {
    icon: Radar,
    title: 'Observability',
    body:
      'Live tracing, anomaly detection, and granular telemetry — visibility without noise.',
  },
  {
    icon: Globe,
    title: 'Interoperability',
    body:
      'Standards-first connectivity across ecosystems and regions with rigorous failover patterns.',
  },
];

export default function PillarsSection() {
  return (
    <section id="how" className="relative bg-[#0B0F1A] py-16 sm:py-24">
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_bottom,transparent,rgba(16,20,34,0.4))]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#E6EDF6] tracking-tight">
            How Xendaya works
          </h2>
          <p className="mt-3 text-[#A1AEBD]">
            A layered system built for trust, performance, and clarity.
          </p>
        </header>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="group relative rounded-xl bg-[#0F1422]/70 border border-[#1C2433] p-5 hover:border-cyan-400/40 transition-colors shadow-[0_8px_24px_-18px_rgba(0,0,0,0.6)]"
            >
              <div className="flex items-start gap-3">
                <div className="h-9 w-9 rounded-md bg-gradient-to-br from-cyan-400/20 to-violet-500/20 flex items-center justify-center border border-[#1C2433]">
                  <Icon className="h-5 w-5 text-cyan-300" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-[#E6EDF6] font-medium">{title}</h3>
                  <p className="mt-2 text-sm text-[#A1AEBD]">{body}</p>
                </div>
              </div>
              <div className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-cyan-400/10 to-violet-500/10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
