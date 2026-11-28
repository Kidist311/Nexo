import { useState, type FormEvent } from "react";
import { useAuth } from "../lib/auth";
import {
  categories,
  challenges,
  developmentGoals,
  interestOptions,
  people,
  problems,
  projects,
} from "../lib/data";
import { useFeedback } from "../lib/feedback";
import { usePreview } from "../lib/preview";
import { navigate, useRoute } from "../lib/router";
import type { ExperienceLevel, Item } from "../lib/types";
import {
  Avatar,
  Badge,
  ChipGroup,
  DeveloperCard,
  Field,
  Heading,
  Icon,
  ItemCard,
  Modal,
  Section,
  btn,
  input,
  primary,
  secondary,
} from "../lib/ui";

const go = (path: string) => {
  navigate(path);
  window.scrollTo(0, 0);
};

function useCollection() {
  const { projects: ownProjects } = usePreview();
  return [...projects, ...ownProjects];
}

export function DeveloperDashboard() {
  const { user } = useAuth();
  const { saved, projects: ownProjects, requests, toggleSave } = usePreview();
  const firstName = (user?.fullName || "Developer").split(" ")[0];
  const stats = [
    {
      label: "Saved Problems",
      value: saved.filter((id) => id < 10).length,
      icon: "bookmark",
      color: "bg-teal-50 text-teal-700",
      target: "/developer/saved",
    },
    {
      label: "Projects Created",
      value: ownProjects.length,
      icon: "folder",
      color: "bg-indigo-50 text-indigo-700",
      target: "/developer/projects",
    },
    {
      label: "Teams Joined",
      value: 0,
      icon: "users",
      color: "bg-amber-50 text-amber-800",
      target: "/developer/teams",
    },
    {
      label: "Pending Requests",
      value: requests.length,
      icon: "clock",
      color: "bg-rose-50 text-rose-700",
      target: "/developer/teams",
    },
  ];
  const cardProps = (item: Item) => ({
    item,
    saved: saved.includes(item.id),
    onSave: () => toggleSave(item.id),
    onOpen: () => go(`/developer/problems/${item.id}`),
  });

  return (
    <>
      <Heading
        title={`Welcome back, ${firstName}!`}
        subtitle="Discover opportunities that match your skills and interests."
        action={
          <button className={primary} onClick={() => go("/developer/submit-problem")}>
            <Icon name="plus" className="h-4 w-4" />
            Submit a problem
          </button>
        }
      />
      <div className="relative mb-7 flex min-h-[191px] items-center overflow-hidden rounded-2xl bg-[#142f3d] px-6 py-7 text-white lg:px-8">
        <div className="relative z-10 max-w-[480px]">
          <span className="mb-3 inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#a8ded6]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#65c7b7]" />
            PURPOSE MEETS POSSIBILITY
          </span>
          <h2 className="text-2xl font-semibold tracking-[-.6px] lg:text-[28px]">
            Your next big idea starts with a real problem.
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Explore challenges that matter. Build something that makes a difference.
          </p>
          <button
            className={`${btn} mt-4 bg-[#b9e7d8] text-[#153f3c]`}
            onClick={() => go("/developer/problems")}
          >
            Discover problems
            <Icon name="arrow" className="h-4 w-4" />
          </button>
        </div>
        <div
          aria-hidden="true"
          className="absolute -right-12 top-[-15px] hidden h-72 w-[400px] sm:block"
        >
          <div className="absolute left-14 top-0 h-64 w-64 rounded-full border border-[#36525b]" />
          <div className="absolute left-24 top-10 h-44 w-44 rounded-full border border-[#36525b]" />
          <div className="absolute left-40 top-24 rounded-2xl border border-[#678b85] bg-[#335b59] p-5 text-[#c8eee0] shadow-xl">
            <Icon name="bulb" className="h-12 w-12" />
          </div>
          <span className="absolute left-8 top-12 rotate-[-12deg] rounded-xl border border-[#567473] bg-[#234752] p-4 text-[#b3dbd3]">
            <Icon name="users" className="h-7 w-7" />
          </span>
          <span className="absolute right-12 top-40 rotate-12 rounded-xl border border-[#567473] bg-[#234752] p-4 text-[#b3dbd3]">
            <Icon name="folder" className="h-7 w-7" />
          </span>
          <span className="absolute right-24 top-9 text-[#b7d9a1]">✧</span>
        </div>
      </div>
      <div className="mb-7 grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map((stat) => (
          <button
            key={stat.label}
            type="button"
            onClick={() => go(stat.target)}
            className="flex items-center gap-4 rounded-xl border border-[#e3e8eb] bg-white p-4 text-left lg:p-5 cursor-pointer"
          >
            <span className={`rounded-xl p-3 ${stat.color}`}>
              <Icon name={stat.icon} />
            </span>
            <span>
              <span className="text-2xl font-semibold">{stat.value}</span>
              <span className="mt-1 block text-xs text-slate-600">{stat.label}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="grid min-w-0 gap-7 xl:grid-cols-[minmax(0,1fr)_290px]">
        <div className="min-w-0">
          <Section
            title="Recommended for you"
            label="Explore problems"
            onViewAll={() => go("/developer/problems")}
          >
            <p className="-mt-2 mb-4 text-sm text-slate-600">
              Real-world challenges, picked for your interests.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              {problems.slice(0, 2).map((item) => (
                <ItemCard key={item.id} {...cardProps(item)} />
              ))}
            </div>
          </Section>
          <Section title="Explore by category" onViewAll={() => go("/developer/problems")}>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {categories.map((category, index) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => go(`/developer/problems?category=${encodeURIComponent(category)}`)}
                  className="flex min-h-[86px] flex-col items-center justify-center gap-2 rounded-xl border border-[#e3e8eb] bg-white px-2 text-center text-xs font-medium hover:border-teal-400 cursor-pointer"
                >
                  <Icon
                    name={
                      ["heart", "book", "leaf", "globe", "folder", "arrow", "users", "bulb"][index]
                    }
                    className={
                      ["text-rose-700", "text-indigo-700", "text-amber-700", "text-teal-700"][
                        index % 4
                      ]
                    }
                  />
                  {category}
                </button>
              ))}
            </div>
          </Section>
          <Section
            title="Trending problems"
            label="View all"
            onViewAll={() => go("/developer/problems")}
          >
            <div className="grid gap-4 md:grid-cols-2">
              {problems.slice(1, 4).map((item) => (
                <ItemCard key={item.id} {...cardProps(item)} />
              ))}
            </div>
          </Section>
          <Section
            title="Projects looking for developers"
            label="View all"
            onViewAll={() => go("/developer/projects")}
          >
            <div className="grid gap-4 md:grid-cols-2">
              {[...projects, ...ownProjects].slice(0, 2).map((item) => (
                <ItemCard
                  key={item.id}
                  item={item}
                  type="Project Details"
                  saved={saved.includes(item.id)}
                  onSave={() => toggleSave(item.id)}
                  onOpen={() => go(`/developer/projects/${item.id}`)}
                />
              ))}
            </div>
          </Section>
        </div>
        <div className="min-w-0">
          <Section
            title="Upcoming challenges"
            label="View all"
            onViewAll={() => go("/developer/challenges")}
          >
            <div className="overflow-hidden rounded-xl border border-[#e3e8eb] bg-white">
              <div className="relative flex h-28 items-center justify-center overflow-hidden bg-[#e8eee5]">
                <div className="absolute -right-3 -top-8 h-40 w-40 rounded-full border border-[#cad6c2]" />
                <div className="absolute -left-5 top-10 h-32 w-32 rounded-full border border-[#cad6c2]" />
                <Icon name="trophy" className="h-12 w-12 text-[#52735c]" />
                <span className="absolute left-4 top-3 rounded bg-white px-2 py-1 text-xs font-medium text-teal-800">
                  Registration open
                </span>
              </div>
              <div className="p-5">
                <p className="text-xs text-slate-600">GLOBAL INNOVATION CHALLENGE</p>
                <h3 className="mt-2 text-lg font-semibold leading-6">
                  Build for a better tomorrow
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Turn bold ideas into real-world impact.
                </p>
                <p className="my-4 flex items-center gap-2 text-xs text-slate-600">
                  <Icon name="clock" className="h-4 w-4" />
                  Registration closes August 30
                </p>
                <button
                  className={`${secondary} w-full`}
                  onClick={() => go("/developer/challenges/21")}
                >
                  Explore challenge
                  <Icon name="arrow" className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Section>
          <Section
            title="Potential teammates"
            label="View all"
            onViewAll={() => go("/developer/developers")}
          >
            <div className="space-y-5 rounded-xl border border-[#e3e8eb] bg-white p-5">
              {people.slice(0, 2).map((person) => (
                <button
                  key={person.name}
                  type="button"
                  className="flex w-full items-center gap-3 text-left cursor-pointer"
                  onClick={() => go(`/developer/developers/${encodeURIComponent(person.name)}`)}
                >
                  <Avatar name={person.name} color={person.color} />
                  <span>
                    <strong className="block text-sm font-semibold">{person.name}</strong>
                    <span className="text-xs text-slate-600">
                      {person.skills.slice(0, 2).join(" · ")}
                    </span>
                  </span>
                  <Icon name="chevron" className="ml-auto h-4 w-4 text-slate-500" />
                </button>
              ))}
              <p className="border-t border-slate-100 pt-4 text-xs leading-5 text-slate-600">
                <span className="font-medium text-teal-800">Better together.</span> Find
                complementary skills and shared interests.
              </p>
            </div>
          </Section>
          <Section title="Recent activity">
            <div className="rounded-xl border border-[#e3e8eb] bg-white p-5">
              {[
                ["check", "Membership request accepted", "HarvestHub · Today"],
                ["spark", "New recommendations", "3 problems match your interests"],
                ["users", "Team invitation received", "OpenCampus · Yesterday"],
                ["bell", "Notification updates", "See all updates"],
              ].map(([icon, title, detail]) => (
                <button
                  key={title}
                  type="button"
                  className="flex w-full gap-3 border-b border-slate-100 py-3 text-left last:border-0 cursor-pointer"
                  onClick={() => go("/developer/notifications")}
                >
                  <span className="rounded-full bg-teal-50 p-2 text-teal-700">
                    <Icon name={icon} className="h-4 w-4" />
                  </span>
                  <span>
                    <strong className="block text-sm font-medium">{title}</strong>
                    <span className="text-xs text-slate-600">{detail}</span>
                  </span>
                </button>
              ))}
            </div>
          </Section>
        </div>
      </div>
    </>
  );
}

type CollectionKind = "problems" | "projects" | "challenges" | "saved";

function itemKind(item: Item): "problems" | "projects" | "challenges" {
  return item.id >= 20 ? "challenges" : item.id >= 10 ? "projects" : "problems";
}

export function CollectionPage({ kind }: { kind: CollectionKind }) {
  const route = useRoute();
  const { saved, toggleSave } = usePreview();
  const allProjects = useCollection();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(route.query.get("category") || "All categories");
  const [sort, setSort] = useState("Recommended");
  const [list, setList] = useState(false);
  const [tab, setTab] = useState("Problems");
  const base = [...problems, ...allProjects, ...challenges];
  const source =
    kind === "saved"
      ? base.filter((item) => saved.includes(item.id) && itemKind(item) === tab.toLowerCase())
      : kind === "projects"
        ? allProjects
        : kind === "challenges"
          ? challenges
          : problems;
  const filtered = source
    .filter(
      (item) =>
        (category === "All categories" || item.category === category) &&
        `${item.title} ${item.description} ${item.tags.join(" ")} ${item.source}`
          .toLowerCase()
          .includes(search.toLowerCase()),
    )
    .sort((a, b) => (sort === "Newest" ? b.id - a.id : a.id - b.id));
  const headings: Record<CollectionKind, [string, string]> = {
    problems: [
      "Discover real-world problems",
      "Explore meaningful challenges and find problems worth solving.",
    ],
    projects: [
      "Discover projects",
      "Find meaningful opportunities, connect with people, and build with purpose.",
    ],
    challenges: [
      "Challenges worth taking on",
      "Open challenges and hackathons looking for curious builders.",
    ],
    saved: ["Your saved possibilities", "Everything you saved, together in one place."],
  };

  return (
    <>
      <Heading
        title={headings[kind][0]}
        subtitle={headings[kind][1]}
        action={
          kind !== "saved" ? (
            <button
              className={primary}
              onClick={() =>
                go(kind === "projects" ? "/developer/create-project" : "/developer/submit-problem")
              }
            >
              <Icon name="plus" />
              {kind === "projects" ? "Create project" : "Submit a problem"}
            </button>
          ) : undefined
        }
      />
      {kind === "saved" && (
        <div role="tablist" className="mb-5 flex flex-wrap gap-2">
          {["Problems", "Projects", "Challenges"].map((value) => (
            <button
              key={value}
              role="tab"
              aria-selected={tab === value}
              className={tab === value ? primary : secondary}
              onClick={() => setTab(value)}
            >
              {value}
            </button>
          ))}
        </div>
      )}
      <div className="mb-5 flex flex-wrap gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <div className="min-w-[180px] flex-1">
          <input
            className={input}
            aria-label="Search collection"
            placeholder="Search by keyword, topic, or skill..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <select
          className={`${input} sm:w-auto`}
          aria-label="Category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          {["All categories", ...categories].map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
        <select
          className={`${input} sm:w-auto`}
          aria-label="Sort results"
          value={sort}
          onChange={(event) => setSort(event.target.value)}
        >
          <option>Recommended</option>
          <option>Newest</option>
        </select>
        <button
          className={secondary}
          aria-pressed={list}
          onClick={() => setList(!list)}
          type="button"
        >
          <Icon name={list ? "grid" : "menu"} />
          {list ? "Grid" : "List"}
        </button>
      </div>
      <div className="mb-5 flex justify-between gap-3 text-sm text-slate-600">
        <span>
          {filtered.length} {kind === "saved" ? "saved items" : "opportunities"} to explore
        </span>
        <span className="flex items-center gap-1 text-xs">
          <Icon name="spark" className="h-4 w-4 text-teal-700" />
          Keyword search · semantic search coming soon
        </span>
      </div>
      <div className={`grid gap-5 ${list ? "" : "md:grid-cols-2 xl:grid-cols-3"}`}>
        {filtered.map((item) => (
          <ItemCard
            key={item.id}
            item={item}
            type={
              itemKind(item) === "projects"
                ? "Project Details"
                : itemKind(item) === "challenges"
                  ? "Challenge Details"
                  : "Problem Details"
            }
            saved={saved.includes(item.id)}
            onSave={() => toggleSave(item.id)}
            onOpen={() => go(`/developer/${itemKind(item)}/${item.id}`)}
            list={list}
          />
        ))}
      </div>
      {!filtered.length && (
        <div className="rounded-xl border border-dashed border-slate-300 p-12 text-center">
          <Icon name="bookmark" className="mx-auto mb-4 text-teal-700" />
          <h2 className="font-semibold">A little room for possibility</h2>
          <p className="mt-2 text-sm text-slate-600">
            Save an item to find it here, or try a different search.
          </p>
          <button className={`${primary} mt-5`} onClick={() => go("/developer/problems")}>
            Explore problems
          </button>
        </div>
      )}
    </>
  );
}

export function DetailPage({ kind, id }: { kind: CollectionKind; id: string }) {
  const { saved, toggleSave, projects: ownProjects, requests, addRequest } = usePreview();
  const { notify } = useFeedback();
  const [ai, setAi] = useState("");
  const [modal, setModal] = useState("");
  const allProjects = [...projects, ...ownProjects];
  const source = kind === "problems" ? problems : kind === "projects" ? allProjects : challenges;
  const item = source.find((candidate) => String(candidate.id) === id) || source[0];
  const back = `/developer/${kind}`;
  const isProblem = kind === "problems";

  return (
    <>
      <button className={`${btn} mb-4 pl-0 text-teal-800`} onClick={() => go(back)}>
        ← Back to discovery
      </button>
      <Heading
        title={item.title}
        subtitle={`${item.category} · ${item.source} · Published August 12, 2026`}
        action={
          <button className={secondary} onClick={() => toggleSave(item.id)}>
            <Icon name="bookmark" />
            {saved.includes(item.id) ? "Saved" : "Save"}
          </button>
        }
      />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_330px]">
        <div className="space-y-6">
          {[
            isProblem ? "Problem overview" : "Overview",
            isProblem ? "Affected stakeholders" : "Objectives",
            "Impact & context",
            isProblem ? "Supporting evidence" : "Skills & team roles",
          ].map((title, index) => (
            <section key={title} className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="mb-3 text-lg font-semibold">{title}</h2>
              <p className="text-sm leading-7 text-slate-600">
                {index === 0
                  ? `${item.description} We are exploring practical, inclusive ways to address this challenge, starting with the needs of the people experiencing it.`
                  : index === 1
                    ? "Local communities, service providers, students, and organizations working to improve equitable access. Start by speaking directly with people who experience the problem."
                    : index === 2
                      ? "Disconnected information and limited resources create barriers to access. A community-informed approach can help reduce wasted time and support better decisions."
                      : isProblem
                        ? "Illustrative community-submitted scenario. No independently verified research has been attached. Further interviews and source validation are needed before making impact claims."
                        : "Frontend Developer · Backend Developer · UI/UX Designer. React, Node.js, user research. All experience levels welcome."}
              </p>
            </section>
          ))}
          <button className={secondary} onClick={() => setModal("Report content")}>
            Report this {isProblem ? "problem" : "opportunity"}
          </button>
        </div>
        <div className="space-y-5">
          {isProblem ? (
            <>
              <section className="rounded-xl border border-[#bcded7] bg-[#eef7f4] p-5">
                <span className="mb-3 flex items-center gap-2 font-semibold text-teal-900">
                  <Icon name="spark" />
                  Explore this problem with AI
                </span>
                <p className="mb-4 text-sm leading-6 text-slate-600">
                  Look at the challenge from a new perspective.
                </p>
                {[
                  "Generate problem summary",
                  "Identify affected stakeholders",
                  "Suggest investigation questions",
                  "Explore solution directions",
                  "Identify missing information",
                ].map((action) => (
                  <button
                    key={action}
                    className={`${secondary} mb-2 w-full justify-between text-left`}
                    onClick={() => setAi(action)}
                  >
                    {action}
                    <Icon name="plus" className="h-4 w-4" />
                  </button>
                ))}
                <p className="mt-3 text-xs leading-5 text-slate-600">
                  AI-generated suggestions — verify information before relying on it. This preview
                  uses illustrative responses, not a live AI service.
                </p>
                {ai && (
                  <div className="mt-4 rounded-lg border border-teal-200 bg-white p-4">
                    <h3 className="text-sm font-semibold text-teal-900">{ai}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {ai.includes("questions")
                        ? "Who is most affected? What workarounds exist today? What would a successful outcome look like to the community?"
                        : ai.includes("missing")
                          ? "Validate the number of people affected, local connectivity, accessibility requirements, and existing solutions through primary research."
                          : ai.includes("stakeholders")
                            ? "Explore the needs of residents, local service providers, community organizations, and public-sector partners."
                            : ai.includes("solution")
                              ? "Investigate an accessible information directory, an offline-first resource finder, or a lightweight service referral tool. Test assumptions with users first."
                              : item.description}
                    </p>
                  </div>
                )}
              </section>
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="font-semibold">Turn understanding into action</h3>
                <button
                  className={`${primary} mt-4 w-full`}
                  onClick={() => go("/developer/create-project")}
                >
                  Create a project
                  <Icon name="arrow" />
                </button>
                <button
                  className={`${secondary} mt-3 w-full`}
                  onClick={() => go("/developer/developers")}
                >
                  Find interested developers
                </button>
              </div>
            </>
          ) : (
            <section className="rounded-xl border border-slate-200 bg-white p-6">
              <Badge tone="green">{kind === "projects" ? "Recruiting" : "Registration open"}</Badge>
              <h2 className="mt-5 font-semibold">
                {kind === "projects"
                  ? "Build something meaningful, together."
                  : "Your next challenge starts here."}
              </h2>
              <p className="my-4 text-sm leading-6 text-slate-600">
                {kind === "projects"
                  ? "3 open roles · All experience levels · Remote"
                  : "Registration deadline: August 30, 2026. Online · Open to all developers."}
              </p>
              <button
                className={`${primary} w-full`}
                onClick={() =>
                  setModal(kind === "projects" ? "Request to join" : "Challenge registration")
                }
              >
                {kind === "projects" ? "Request to join" : "Registration information"}
                <Icon name="arrow" />
              </button>
              <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                <Avatar name={item.source} />
                <span className="text-sm">
                  {item.source}
                  <span className="block text-xs text-slate-600">
                    {kind === "projects" ? "Project creator" : "Organizer"}
                  </span>
                </span>
              </div>
              {kind === "projects" && requests.includes(item.title) && (
                <p className="mt-4 text-xs text-teal-800">Your join request is pending.</p>
              )}
            </section>
          )}
        </div>
      </div>
      <Modal open={Boolean(modal)} title={modal} onClose={() => setModal("")}>
        {modal === "Report content" ? (
          <div>
            <p className="text-sm leading-7 text-slate-600">
              This is an illustrative preview. A verified moderation service is not connected, so
              reports are not submitted anywhere.
            </p>
            <button className={`${primary} mt-5`} onClick={() => setModal("")}>
              Got it
            </button>
          </div>
        ) : (
          <form
            className="space-y-4"
            onSubmit={(event: FormEvent) => {
              event.preventDefault();
              if (modal === "Request to join") addRequest(item.title);
              notify(
                modal === "Request to join"
                  ? "Request sent. View it in My Teams → Pending join requests."
                  : "Your response has been recorded in this preview.",
              );
              setModal("");
            }}
          >
            {modal === "Request to join" && (
              <Field label="Desired role">
                <select className={`${input} mt-2`}>
                  <option>Frontend Developer</option>
                  <option>Backend Developer</option>
                  <option>UI/UX Designer</option>
                </select>
              </Field>
            )}
            {(modal === "Request to join"
              ? ["Short introduction", "Relevant skills", "Why are you interested?"]
              : ["Reason or details"]
            ).map((field) => (
              <Field key={field} label={field} required>
                <textarea required rows={2} className={`${input} mt-2`} />
              </Field>
            ))}
            <p className="text-xs leading-5 text-slate-600">
              Preview action only. No external message will be sent.
            </p>
            <button className={`${primary} w-full`} type="submit">
              {modal === "Request to join" ? "Send join request" : "Confirm"}
              <Icon name="arrow" />
            </button>
          </form>
        )}
      </Modal>
    </>
  );
}

export function DevelopersPage() {
  const [search, setSearch] = useState("");
  const [experience, setExperience] = useState("All experience levels");
  const filtered = people.filter(
    (person) =>
      `${person.name} ${person.skills.join(" ")} ${person.interest}`
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      (experience === "All experience levels" || person.experience === experience),
  );
  return (
    <>
      <Heading
        title="Find your people"
        subtitle="Complementary skills. Shared interests. Meaningful possibilities."
      />
      <div className="mb-6 flex flex-wrap gap-3">
        <input
          aria-label="Search developers"
          className={`${input} flex-1`}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by name, skill, or interest..."
        />
        <select
          aria-label="Experience level"
          className={`${input} sm:w-auto`}
          value={experience}
          onChange={(event) => setExperience(event.target.value)}
        >
          <option>All experience levels</option>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Experienced</option>
        </select>
      </div>
      <Section title="Potential teammates for you">
        <div className="mb-5 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm leading-6 text-teal-900">
          Suggested for shared interests in healthcare, education, and social impact. Explore
          profiles to assess complementary skills — you decide who to collaborate with.
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((person) => (
            <DeveloperCard
              key={person.name}
              person={person}
              onView={() => go(`/developer/developers/${encodeURIComponent(person.name)}`)}
            />
          ))}
        </div>
        {!filtered.length && (
          <p className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-600">
            No developers match those filters.
          </p>
        )}
      </Section>
    </>
  );
}

export function DeveloperProfileView({ name }: { name: string }) {
  const { notify } = useFeedback();
  const [modal, setModal] = useState(false);
  const person = people.find((candidate) => candidate.name === name) || people[0];
  return (
    <>
      <button
        className={`${btn} mb-4 pl-0 text-teal-800`}
        onClick={() => go("/developer/developers")}
      >
        ← Back to developers
      </button>
      <Heading title="Developer profile" subtitle="Great things start with the right connection." />
      <div className="max-w-3xl rounded-2xl border border-slate-200 bg-white p-7">
        <div className="-mx-7 -mt-7 mb-[-40px] h-36 rounded-t-2xl bg-[#dfeee8]" />
        <div className="relative">
          <Avatar name={person.name} size="h-24 w-24 border-4 border-white" color={person.color} />
          <h2 className="mt-4 text-2xl font-semibold">{person.name}</h2>
          <p className="mt-2 text-sm text-slate-600">
            {person.role} · {person.experience} · Open to collaborate
          </p>
          <p className="my-6 text-sm leading-7 text-slate-600">{person.bio}</p>
          {[
            ["Technical skills", person.skills.join(" · ")],
            ["Interests", person.interest],
            [
              "Development goals",
              "Build meaningful projects · Learn new technologies · Find collaborators",
            ],
            ["Portfolio", "Portfolio links have not been added yet."],
          ].map(([title, detail]) => (
            <div key={title} className="border-t border-slate-100 py-5">
              <h3 className="mb-2 font-semibold">{title}</h3>
              <p className="text-sm text-slate-600">{detail}</p>
            </div>
          ))}
          <button className={primary} onClick={() => setModal(true)}>
            Express interest
            <Icon name="arrow" />
          </button>
        </div>
      </div>
      <Modal open={modal} title="Express interest" onClose={() => setModal(false)}>
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            notify(`Interest in ${person.name} recorded for this preview session.`);
            setModal(false);
          }}
        >
          {["Introduce yourself", "What would you like to build together?"].map((field) => (
            <Field key={field} label={field} required>
              <textarea required rows={3} className={`${input} mt-2`} />
            </Field>
          ))}
          <p className="text-xs leading-5 text-slate-600">
            Preview action only. No external message will be sent.
          </p>
          <button className={`${primary} w-full`}>Confirm interest</button>
        </form>
      </Modal>
    </>
  );
}

export function TeamsPage() {
  const { notify } = useFeedback();
  const { projects: ownProjects, requests } = usePreview();
  const [tab, setTab] = useState("My teams");
  const [modal, setModal] = useState(false);
  const rows = tab === "Sent requests" ? requests : ownProjects.map((project) => project.title);
  return (
    <>
      <Heading
        title="Good people. Shared purpose."
        subtitle="Your teams, invitations, and membership requests — all in one place."
        action={
          <button className={primary} onClick={() => go("/developer/create-project")}>
            Create a project
          </button>
        }
      />
      <div className="mb-6 flex flex-wrap gap-2" role="tablist">
        {["My teams", "Teams I created", "Pending join requests", "Sent requests"].map((value) => (
          <button
            key={value}
            role="tab"
            aria-selected={tab === value}
            className={tab === value ? primary : secondary}
            onClick={() => setTab(value)}
          >
            {value}
          </button>
        ))}
      </div>
      <div className="space-y-4">
        {rows.map((row) => (
          <div
            key={row}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-6"
          >
            <div>
              <h3 className="font-semibold">{row}</h3>
              <p className="mt-2 text-sm text-slate-600">
                {tab === "Sent requests"
                  ? "Request pending · Frontend developer"
                  : "Owner: You · Recruiting · Team formation"}
              </p>
            </div>
            <button className={secondary} onClick={() => setModal(true)}>
              View details
            </button>
          </div>
        ))}
        {!rows.length && (
          <div className="rounded-xl border border-dashed border-slate-300 p-12 text-center">
            <Icon name="users" className="mx-auto mb-4 text-teal-700" />
            <h2 className="text-lg font-semibold">Your next team is out there.</h2>
            <p className="my-3 text-sm text-slate-600">
              Explore open opportunities or start a project of your own.
            </p>
            <button className={primary} onClick={() => go("/developer/projects")}>
              Explore projects
            </button>
          </div>
        )}
      </div>
      <Modal open={modal} title="Team details" onClose={() => setModal(false)}>
        <div className="space-y-4 text-sm leading-7 text-slate-600">
          <p>
            Roles: Frontend Developer, Backend Developer, UI/UX Designer
            <br />
            Status: Recruiting
          </p>
          <button
            className={secondary}
            onClick={() => {
              notify("Recruitment closed for this preview session.");
              setModal(false);
            }}
          >
            Close recruitment
          </button>
        </div>
      </Modal>
    </>
  );
}

export function DeveloperProfilePage() {
  const { user, updateProfile } = useAuth();
  const { notify } = useFeedback();
  const profile = user?.profile.developer;
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    fullName: profile?.fullName || user?.fullName || "",
    photoUrl: profile?.photoUrl || "",
    biography: profile?.biography || "",
    skills: (profile?.skills || []).join(", "),
    technologies: (profile?.technologies || []).join(", "),
    experienceLevel: (profile?.experienceLevel || "") as ExperienceLevel | "",
    interests: profile?.interests || [],
    goals: profile?.goals || [],
    github: profile?.github || "",
    linkedin: profile?.linkedin || "",
    website: profile?.website || "",
  });
  const toggle = (field: "interests" | "goals", option: string) => {
    const current = form[field];
    setForm({
      ...form,
      [field]: current.includes(option)
        ? current.filter((value) => value !== option)
        : [...current, option],
    });
  };
  const save = (event: FormEvent) => {
    event.preventDefault();
    updateProfile({
      fullName: form.fullName.trim(),
      developer: {
        ...form,
        skills: form.skills
          .split(",")
          .map((value) => value.trim())
          .filter(Boolean),
        technologies: form.technologies
          .split(",")
          .map((value) => value.trim())
          .filter(Boolean),
      },
    });
    setEditing(false);
    notify("Profile updated.");
  };
  const details: Array<[string, string]> = [
    ["Name", profile?.fullName || user?.fullName || ""],
    ["Biography", profile?.biography || "Add a short biography from your profile settings."],
    ["Skills", profile?.skills.join(" · ") || "Not added yet"],
    ["Technologies", profile?.technologies.join(" · ") || "Not added yet"],
    ["Experience level", profile?.experienceLevel || "Not added yet"],
    ["Interests", profile?.interests.join(" · ") || "Not added yet"],
    ["Development goals", profile?.goals.join(" · ") || "Not added yet"],
    ["GitHub", profile?.github || "Not added yet"],
    ["LinkedIn", profile?.linkedin || "Not added yet"],
    ["Portfolio", profile?.website || "Not added yet"],
  ];

  return (
    <>
      <Heading title="My profile" subtitle="Your developer identity across NEXO." />
      <div className="max-w-3xl rounded-2xl border border-slate-200 bg-white p-7">
        <div className="-mx-7 -mt-7 mb-[-40px] h-36 rounded-t-2xl bg-[#dfeee8]" />
        <div className="relative">
          <Avatar
            name={profile?.fullName || user?.fullName || "Developer"}
            src={profile?.photoUrl || undefined}
            size="h-24 w-24 border-4 border-white"
          />
          <h2 className="mt-4 text-2xl font-semibold">{profile?.fullName || user?.fullName}</h2>
          <p className="mt-2 text-sm text-slate-600">
            Developer · {profile?.experienceLevel || "Experience not set"}
          </p>
          <div className="mt-6">
            {details.map(([title, detail]) => (
              <div key={title} className="border-t border-slate-100 py-5">
                <h3 className="mb-2 font-semibold">{title}</h3>
                <p className="break-words text-sm text-slate-600">{detail}</p>
              </div>
            ))}
          </div>
          <button className={primary} onClick={() => setEditing(!editing)}>
            {editing ? "Close editor" : "Edit profile"}
            <Icon name="arrow" />
          </button>
        </div>
      </div>
      {editing && (
        <form
          className="mt-6 max-w-3xl space-y-5 rounded-xl border border-slate-200 bg-white p-6"
          onSubmit={save}
        >
          <h2 className="text-lg font-semibold">Edit developer profile</h2>
          <Field label="Full name" required>
            <input
              className={`${input} mt-2`}
              value={form.fullName}
              onChange={(event) => setForm({ ...form, fullName: event.target.value })}
            />
          </Field>
          <Field label="Profile picture URL">
            <input
              className={`${input} mt-2`}
              value={form.photoUrl}
              onChange={(event) => setForm({ ...form, photoUrl: event.target.value })}
            />
          </Field>
          <Field label="Short biography">
            <textarea
              rows={3}
              className={`${input} mt-2`}
              value={form.biography}
              onChange={(event) => setForm({ ...form, biography: event.target.value })}
            />
          </Field>
          <Field label="Technical skills" hint="Separate with commas.">
            <input
              className={`${input} mt-2`}
              value={form.skills}
              onChange={(event) => setForm({ ...form, skills: event.target.value })}
            />
          </Field>
          <Field label="Preferred technologies" hint="Separate with commas.">
            <input
              className={`${input} mt-2`}
              value={form.technologies}
              onChange={(event) => setForm({ ...form, technologies: event.target.value })}
            />
          </Field>
          <Field label="Experience level">
            <select
              className={`${input} mt-2`}
              value={form.experienceLevel}
              onChange={(event) =>
                setForm({ ...form, experienceLevel: event.target.value as ExperienceLevel })
              }
            >
              <option value="">Select…</option>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Experienced</option>
            </select>
          </Field>
          <div>
            <span className="mb-2 block text-sm font-medium">Interests</span>
            <ChipGroup
              options={interestOptions}
              selected={form.interests}
              onToggle={(option) => toggle("interests", option)}
            />
          </div>
          <div>
            <span className="mb-2 block text-sm font-medium">Development goals</span>
            <ChipGroup
              options={developmentGoals}
              selected={form.goals}
              onToggle={(option) => toggle("goals", option)}
            />
          </div>
          {(["github", "linkedin", "website"] as const).map((field) => (
            <Field
              key={field}
              label={
                field === "website"
                  ? "Personal website"
                  : field === "github"
                    ? "GitHub URL"
                    : "LinkedIn URL"
              }
            >
              <input
                className={`${input} mt-2`}
                value={form[field]}
                onChange={(event) => setForm({ ...form, [field]: event.target.value })}
              />
            </Field>
          ))}
          <div className="flex flex-wrap gap-3">
            <button className={primary} type="submit">
              Save changes
            </button>
            <button type="button" className={secondary} onClick={() => setEditing(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </>
  );
}

export function DeveloperSettingsPage() {
  const { notify } = useFeedback();
  const { user } = useAuth();
  const [tab, setTab] = useState("Account");
  const tabs = [
    "Account",
    "Profile visibility",
    "Skills & interests",
    "Development goals",
    "Password",
    "Notifications",
  ];
  const fields =
    tab === "Password"
      ? ["Current password", "New password", "Confirm password"]
      : tab === "Skills & interests"
        ? ["Skills", "Areas of interest"]
        : tab === "Development goals"
          ? ["Your goals"]
          : ["Full name", "Email"];
  return (
    <>
      <Heading title="Make NEXO yours" subtitle="Manage your profile, preferences, and account." />
      <div className="mb-6 flex flex-wrap gap-2" role="tablist">
        {tabs.map((value) => (
          <button
            key={value}
            role="tab"
            aria-selected={tab === value}
            className={tab === value ? primary : secondary}
            onClick={() => setTab(value)}
          >
            {value}
          </button>
        ))}
      </div>
      <form
        className="max-w-2xl space-y-5 rounded-xl border border-slate-200 bg-white p-6"
        onSubmit={(event) => {
          event.preventDefault();
          notify("Preferences saved for this preview session.");
        }}
      >
        <h2 className="text-lg font-semibold">{tab} preferences</h2>
        {fields.map((field) => (
          <Field key={field} label={field}>
            <input
              type={tab === "Password" ? "password" : field === "Email" ? "email" : "text"}
              className={`${input} mt-2`}
              defaultValue={
                field === "Full name"
                  ? user?.fullName || ""
                  : field === "Email"
                    ? user?.email || ""
                    : ""
              }
            />
          </Field>
        ))}
        {tab !== "Password" && (
          <div className="space-y-3">
            {["Public profile", "Email recommendations", "Team request notifications"].map(
              (label) => (
                <label
                  key={label}
                  className="flex min-h-11 items-center justify-between gap-3 text-sm"
                >
                  {label}
                  <input type="checkbox" defaultChecked className="h-5 w-5 accent-teal-700" />
                </label>
              ),
            )}
          </div>
        )}
        <button className={primary}>Save preferences</button>
        <p className="text-xs leading-5 text-slate-600">
          Preview only. Password and email changes here do not update your mock account — use the
          password reset page for that.
        </p>
      </form>
    </>
  );
}
