'use client';

export const ServicesSection = () => {
  const services = [
    { title: "Smart Scheduling", desc: "AI-powered calendar that eliminates gaps." },
    { title: "Inventory Intelligence", desc: "Auto-reorder products before they run out." },
    { title: "Staff Payroll", desc: "Automated commissions and salary payouts." },
    { title: "Marketing Suite", desc: "WhatsApp & SMS campaigns that actually convert." },
  ];

  return (
    <section className="py-24 bg-[#0f111a] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          <div>
            <div className="text-[#D4AF37] font-bold tracking-widest uppercase mb-4 text-sm">Our Ecosystem</div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">More Than Just<br />Booking Software.</h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              ClassicCut is a complete operating system designed for the modern salon entrepreneur. We replace 5 different tools with one seamless ecosystem.
            </p>
            <button className="px-8 py-4 border border-[#D4AF37] text-[#D4AF37] rounded-full hover:bg-[#D4AF37] hover:text-black transition-all font-bold">
              Explore All Features
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {services.map((s, i) => (
              <div key={i} className="group p-6 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl transition-all cursor-default">
                <h3 className="text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">{s.title}</h3>
                <p className="text-slate-500 mt-2">{s.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};