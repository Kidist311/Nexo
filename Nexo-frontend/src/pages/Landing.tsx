import { problems } from "../lib/data";
import { navigate } from "../lib/router";
import { Icon, primary, secondary } from "../lib/ui";

export function Landing() {
  const go = (path: string) => {
    navigate(path);
    window.scrollTo(0, 0);
  };

  return (
    <main className="mx-auto max-w-6xl px-6">
      <section className="grid items-center gap-12 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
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

        <div className="rounded-3xl bg-[#e8f1ed] p-8 lg:p-10">
          <div className="grid gap-4">
            {[
              ["bulb", "Discover problems"],
              ["users", "Find your people"],
              ["spark", "Build with purpose"],
            ].map(([icon, label]) => (
              <div
                key={label}
                className="flex items-center gap-4 rounded-xl border border-teal-100 bg-white px-5 py-4"
              >
                <span className="rounded-lg bg-teal-50 p-2.5 text-teal-700">
                  <Icon name={icon} />
                </span>
                <span className="font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mb-16">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold">Problems worth exploring</h2>
          <button
            className="min-h-11 text-sm font-medium text-teal-800 cursor-pointer"
            onClick={() => go("/login?next=%2Fdeveloper%2Fproblems")}
          >
            View all →
          </button>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {problems.slice(0, 2).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => go(`/login?next=%2Fdeveloper%2Fproblems%2F${item.id}`)}
              className="group flex items-center gap-4 rounded-xl border border-[#e3e8eb] bg-white p-5 text-left transition hover:border-teal-300 cursor-pointer"
            >
              <span
                className={`rounded-md px-2.5 py-1 text-xs font-medium ${item.color}`}
              >
                {item.category}
              </span>
              <strong className="min-w-0 flex-1 font-semibold group-hover:text-teal-800">
                {item.title}
              </strong>
              <Icon name="arrow" className="h-4 w-4 text-teal-700" />
            </button>
          ))}
        </div>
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
