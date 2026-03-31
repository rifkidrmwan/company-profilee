const services = [
  {
    title: "Showroom Consultation",
    price: "Free",
    desc: "Model guidance, options, and ownership consultation with product specialists.",
    quote: "Clear explanation and honest recommendations.",
  },
  {
    title: "Test Drive Booking",
    price: "From $30",
    desc: "Schedule a test drive with flexible time slots and professional assistance.",
    quote: "Smooth booking and premium experience.",
  },
  {
    title: "Financing & Trade-In",
    price: "Custom",
    desc: "Financing plans, leasing support, and trade-in valuation with transparent terms.",
    quote: "Best plan options and very helpful team.",
  },
  {
    title: "Aftersales Support",
    price: "From $120",
    desc: "Maintenance planning, service reminders, and genuine parts recommendations.",
    quote: "Fast response and reliable aftersales support.",
  },
  {
    title: "Vehicle Delivery",
    price: "From $80",
    desc: "Premium delivery, documentation support, and handover guidance.",
    quote: "Delivery was on time and very professional.",
  },
  {
    title: "Detailing & Care",
    price: "From $90",
    desc: "Interior/exterior detailing, coating consultation, and care packages.",
    quote: "Car looks brand new after detailing.",
  },
];

function ServicesPage() {
  return (
    <div className="space-y-8 text-white">
      <h1 className="text-3xl font-extrabold">Services</h1>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => (
          <div key={service.title} className="rounded-3xl border border-white/10 bg-[#0b1220] p-6">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-lg font-extrabold">{service.title}</h2>
              <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-white/80">
                {service.price}
              </span>
            </div>

            <p className="mt-3 text-sm text-white/70">{service.desc}</p>

            <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="text-[11px] font-semibold text-white/50">Client testimonial</div>
              <div className="mt-2 text-sm text-white/80">“{service.quote}”</div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default ServicesPage;