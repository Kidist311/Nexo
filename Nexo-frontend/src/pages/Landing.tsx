import heroArt from "../assets/hero-art.jpg";
import collabArt from "../assets/collab-art.jpg";
import impactArt from "../assets/impact-art.jpg";
import { navigate } from "../lib/router";
import { Icon, primary, secondary } from "../lib/ui";

const pillars = [
  { icon: "bulb", label: "Discover problems" },
  { icon: "users", label: "Find your people" },
  { icon: "spark", label: "Build with purpose" },
];

const gallery = [
  {
    src: collabArt,
    alt: "Editorial illustration of people collaborating across geometric arches and pathways",
    title: "Collaborate across disciplines",
    caption: "Connect builders, thinkers, and contributors around shared goals.",
  },
  {
    src: impactArt,
    alt: "Editorial illustration of organic growth emerging from architectural grids under warm sunlight",
    title: "Shape lasting impact",
    caption: "Turn thoughtful ideas into grounded, purposeful real-world solutions.",
  },
];

export function Landing() {
  const go = (path: string) => {
    navigate(path);
    window.scrollTo(0, 0);
  };

  return (
    <main className="mx-auto max-w-6xl px-6">
      <section className="grid items-center gap-12 py-16 lg:grid-cols-[1fr_1.05fr] lg:py-24">
        <div>
          <h1 className="text-5xl font-semibold leading-[1.1] tracking-[-2.5px] lg:text-6xl">
            Real problems.
            <br />
            <span className="text-[#238b8d]">Real impact.</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-slate-600">
            Find challenges worth solving. Build with people who care.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <button className={primary} onClick={() => go("/login?next=%2Fdeveloper%2Fproblems")}>
              Explore problems
              <Icon name="arrow" />
            </button>
            <button className={secondary} onClick={() => go("/signup")}>
              Join NEXO
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-teal-100 bg-[#e8f1ed] p-4 shadow-sm sm:p-5">
          <div className="overflow-hidden rounded-2xl bg-white">
            <img
              src={heroArt}
              alt="Artistic illustration symbolizing community collaboration and connected ideas"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
            {pillars.map(({ icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2.5 rounded-xl border border-teal-100 bg-white/95 px-3.5 py-3"
              >
                <span className="rounded-lg bg-teal-50 p-2 text-teal-700">
                  <Icon name={icon} className="h-4 w-4" />
                </span>
                <span className="text-xs font-medium text-[#1d2935]">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mb-16 grid gap-6 md:grid-cols-2">
        {gallery.map((item) => (
          <figure
            key={item.title}
            className="group overflow-hidden rounded-2xl border border-[#e3e8eb] bg-white transition hover:border-teal-300"
          >
            <div className="overflow-hidden bg-[#e8f1ed]">
              <img
                src={item.src}
                alt={item.alt}
                className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <figcaption className="p-6">
              <h2 className="text-base font-semibold text-[#1d2935]">{item.title}</h2>
              <p className="mt-1.5 text-sm leading-6 text-slate-600">{item.caption}</p>
            </figcaption>
          </figure>
        ))}
      </section>

      <section className="mb-12 rounded-2xl bg-[#142f3d] px-8 py-12 text-center text-white">
        <h2 className="text-2xl font-semibold">Ready to begin?</h2>
        <button
          className={`${primary} mt-5`}
          onClick={() => go("/signup")}
        >
          Join NEXO
          <Icon name="arrow" />
        </button>
      </section>

      <footer className="flex items-center justify-between py-8 text-xs text-slate-500">
        <span className="text-lg font-bold text-teal-700">n.</span>
        <span>© 2026 NEXO</span>
      </footer>
    </main>
  );
}
