export default function MetricsStrip() {
  const items = [
    { label: 'latency', value: '35ms' },
    { label: 'uptime', value: '99.99%' },
    { label: 'integrations', value: '40+' },
    { label: 'regions', value: '12' },
  ];

  return (
    <section aria-label="Key metrics" className="bg-[#0E1117] border-y border-[#1C2433]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 sm:grid-cols-4 gap-6">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col items-start">
            <span className="text-2xl font-semibold text-[#E6EDF6] tracking-tight">
              {item.value}
            </span>
            <span className="text-xs font-mono uppercase tracking-wider text-[#6B7A90]">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
