import { Link } from "react-router-dom";

type Car = {
  name: string;
  spec: string;
  price: string;
};

type Testimonial = {
  quote: string;
  name: string;
};

const FEATURED_CARS: Car[] = [
  { name: "911 Carrera", spec: "3.0L Twin-Turbo • 385 HP", price: "From $114,400" },
  { name: "Taycan", spec: "EV • Up to 750 HP (overboost)", price: "From $99,400" },
  { name: "Cayenne", spec: "SUV • 340–729 HP", price: "From $79,200" },
];

const TESTIMONIALS: Testimonial[] = [
  { quote: "The showroom experience was premium, fast, and welcoming.", name: "Rina Putri" },
  { quote: "Amazing service and clear guidance on financing options.", name: "Fajar Prasetyo" },
  { quote: "Delivery was smooth, and aftersales support is top tier.", name: "Kevin Tan" },
];

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center">
      <div className="text-xs font-semibold uppercase tracking-widest text-white/55">{label}</div>
      <div className="mt-2 text-3xl font-extrabold text-white">{value}</div>
    </div>
  );
}

function HomePage() {
  return (
    <div className="space-y-10 text-white">
      <section className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#071120] shadow-[0_30px_120px_rgba(0,0,0,0.45)]">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(1000px_circle_at_20%_20%,rgba(255,255,255,0.07),transparent_55%),radial-gradient(800px_circle_at_85%_25%,rgba(59,130,246,0.18),transparent_55%),radial-gradient(700px_circle_at_55%_100%,rgba(99,102,241,0.16),transparent_50%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,10,25,0.15)_0%,rgba(3,10,25,0.55)_60%,rgba(3,10,25,0.92)_100%)]" />
          <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-size-[72px_72px]" />
          <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="absolute -right-24 top-12 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
          <div className="absolute left-1/3 bottom-[-140px] h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl" />
        </div>

        <div className="relative grid grid-cols-1 gap-10 px-8 py-10 md:grid-cols-2 md:items-center md:px-12 md:py-14">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-white/80">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Showroom Open • Book a test drive
            </div>

            <h1 className="mt-5 text-[42px] font-extrabold leading-[0.95] tracking-tight sm:text-[60px]">
              LUXURY
              <br />
              PERFORMANCE
              <br />
              CARS AT YOUR
              <br />
              DESTINATION
            </h1>

            <p className="mt-6 max-w-md text-sm leading-7 text-white/75">
              Discover iconic Porsche performance. Explore our latest lineup, schedule a test drive,
              and enjoy a premium showroom experience.
            </p>

            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                to="/services"
                className="rounded-xl bg-white px-5 py-3 text-xs font-extrabold tracking-widest text-[#071120] transition hover:bg-white/90"
              >
                LEARN MORE
              </Link>

              <Link
                to="/about"
                className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-xs font-extrabold tracking-widest text-white transition hover:bg-white/10"
              >
                ABOUT US
              </Link>
            </div>

            <div className="pointer-events-none mt-10 hidden text-[120px] font-extrabold leading-none text-white/5 md:block">
              1960
            </div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-black/40 shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
              <div className="relative h-[260px] w-full sm:h-[320px] md:h-[360px]">
                <img
                  src="/car-hero.jpg"
                  alt="Porsche"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="absolute left-5 top-5 h-14 w-14 overflow-hidden rounded-full border border-white/20 bg-white/5 backdrop-blur">
                <img
                  src="/logo.png"
                  alt="logo"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="relative px-8 pb-8 md:px-12 md:pb-10">
          <div className="grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur md:grid-cols-3">
            <Stat label="Base Price" value="$5,647" />
            <Stat label="Power" value="545 HP" />
            <Stat label="Engine" value="756 V8" />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-extrabold tracking-tight">Featured Models</h2>

        <div className="grid gap-5 md:grid-cols-3">
          {FEATURED_CARS.map((car) => (
            <div
              key={car.name}
              className="rounded-[24px] border border-white/10 bg-[#0b1220] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
            >
              <div className="text-xl font-extrabold">{car.name}</div>
              <div className="mt-2 text-sm text-white/70">{car.spec}</div>

              <div className="mt-5 rounded-2xl bg-white/5 px-4 py-3">
                <div className="text-xs font-semibold text-white/55">Starting</div>
                <div className="mt-1 text-xl font-extrabold">{car.price}</div>
              </div>

              <Link
                to="/services"
                className="mt-5 inline-block text-sm font-extrabold text-sky-300 transition hover:underline"
              >
                View details →
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-extrabold tracking-tight">Testimonials</h2>

        <div className="grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.name}
              className="rounded-[24px] border border-white/10 bg-[#0b1220] p-6"
            >
              <p className="text-sm leading-7 text-white/80">“{item.quote}”</p>
              <div className="mt-5 text-sm font-extrabold">{item.name}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[24px] border border-white/10 bg-[#0b1220] p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-2xl font-extrabold">Ready for a test drive?</div>
            <div className="mt-2 text-sm text-white/70">
              Contact our showroom team for availability and scheduling.
            </div>
          </div>

          <Link
            to="/teams"
            className="rounded-2xl bg-white px-5 py-3 text-sm font-extrabold text-[#071120] transition hover:bg-white/90"
          >
            Meet the Team
          </Link>
        </div>
      </section>
    </div>
  );
}

export default HomePage;