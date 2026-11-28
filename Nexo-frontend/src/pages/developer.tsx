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
      label: "Saved problems",
      value: saved.filter((id) => id < 10).length,
      icon: "bookmark",
      target: "/developer/saved",
    },
    {
      label: "Projects created",
      value: ownProjects.length,
      icon: "folder",
      target: "/developer/projects",
    },
    {
      label: "Teams joined",
      value: 0,
      icon: "users",
      target: "/developer/teams",
    },
    {
      label: "Pending requests",
      value: requests.length,
      icon: "clock",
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
    <div className="space-y-8">
      <Heading
        title={`Welcome back, ${firstName}`}
        subtitle="A calm overview of challenges, projects, and people matched to your work."
        action={
          <button className={primary} onClick={() => go("/developer/submit-problem")}>
            <Icon name="plus" className="h-4 w-4" />
            Submit a problem
          </button>
        }
      />

      {/* Unified hairline stat bar */}
      <div className="grid grid-cols-2 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-[#e5eaee] bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        {stats.map((stat) => (
          <button
            key={stat.label}
            type="button"
            onClick={() => go(stat.target)}
            className="group flex items-center justify-between px-5 py-4 text-left transition hover:bg-[#f7faf9] cursor-pointer"
          >
            <div>
              <span className="block text-xs font-medium text-slate-500">{stat.label}</span>
              <span className="mt-1.5 block text-2xl font-semibold tracking-tight text-[#142f3d] tabular-nums">
                {stat.value}
              </span>
            </div>
            <span className="rounded-lg p-2 text-slate-400 transition group-hover:bg-teal-50 group-hover:text-teal-700">
              <Icon name={stat.icon} className="h-4 w-4" />
            </span>
          </button>
        ))}
      </div>

      {/* Serene spotlight banner */}
      <section className="relative overflow-hidden rounded-2xl bg-[#142f3d] px-7 py-7 text-white sm:px-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#238b8d]/25 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-24 h-56 w-56 rounded-full border border-white/10"
        />
        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-lg">
            <span className="text-[11px] font-medium uppercase tracking-[1.6px] text-[#9ad9cf]">
              Focus · Purpose meets craft
            </span>
            <h2 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
              Your next meaningful build starts with a real problem.
            </h2>
            <p className="mt-1.5 text-sm leading-6 text-slate-300">
              Explore curated challenges and team up with people building practical solutions.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <button
              type="button"
              className={`${btn} bg-[#b9e7d8] text-[#142f3d]`}
              onClick={() => go("/developer/problems")}
            >
              Discover problems
              <Icon name="arrow" className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Subtle topic pills */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs font-medium text-slate-500">Topics</span>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => go(`/developer/problems?category=${encodeURIComponent(category)}`)}
            className="rounded-full border border-[#e3e8eb] bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-teal-400 hover:text-teal-800 cursor-pointer"
          >
            {category}
          </button>
        ))}
      </div>

      {/* Main content + calm sidebar */}
      <div className="grid min-w-0 gap-8 xl:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-8">
          <Section
            title="Picked for you"
            label="All problems"
            onViewAll={() => go("/developer/problems")}
          >
            <div className="grid gap-4 md:grid-cols-2">
              {problems.slice(0, 2).map((item) => (
                <ItemCard key={item.id} {...cardProps(item)} />
              ))}
            </div>
          </Section>

          <Section
            title="Open projects"
            label="All projects"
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

        <aside className="min-w-0 space-y-6">
          <div className="rounded-2xl border border-[#e5eaee] bg-white p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-[#e8f1ed] px-2.5 py-1 text-[11px] font-medium text-teal-800">
                Registration open
              </span>
              <button
                type="button"
                onClick={() => go("/developer/challenges")}
                className="text-xs font-medium text-teal-800 hover:underline cursor-pointer"
              >
                All challenges
              </button>
            </div>
            <h3 className="mt-4 text-base font-semibold text-[#142f3d]">
              Build for a better tomorrow
            </h3>
            <p className="mt-1.5 text-sm leading-6 text-slate-600">
              Global Innovation Challenge · Closes August 30
            </p>
            <button
              type="button"
              className={`${secondary} mt-4 w-full`}
              onClick={() => go("/developer/challenges/21")}
            >
              Explore challenge
              <Icon name="arrow" className="h-4 w-4" />
            </button>
          </div>

          <div className="rounded-2xl border border-[#e5eaee] bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#142f3d]">Potential teammates</h3>
              <button
                type="button"
                onClick={() => go("/developer/developers")}
                className="text-xs font-medium text-teal-800 hover:underline cursor-pointer"
              >
                View all
              </button>
            </div>
            <div className="space-y-3.5">
              {people.slice(0, 2).map((person) => (
                <button
                  key={person.name}
                  type="button"
                  className="flex w-full items-center gap-3 rounded-xl p-1.5 text-left transition hover:bg-slate-50 cursor-pointer"
                  onClick={() => go(`/developer/developers/${encodeURIComponent(person.name)}`)}
                >
                  <Avatar name={person.name} color={person.color} size="h-9 w-9" />
                  <span className="min-w-0 flex-1">
                    <strong className="block truncate text-sm font-medium text-[#1d2935]">
                      {person.name}
                    </strong>
                    <span className="block truncate text-xs text-slate-500">
                      {person.skills.slice(0, 2).join(" · ")}
                    </span>
                  </span>
                  <Icon name="chevron" className="h-4 w-4 text-slate-400" />
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#e5eaee] bg-white p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#142f3d]">Recent activity</h3>
              <button
                type="button"
                onClick={() => go("/developer/notifications")}
                className="text-xs font-medium text-teal-800 hover:underline cursor-pointer"
              >
                See all
              </button>
            </div>
            <div className="divide-y divide-slate-100">
              {[
                ["Membership request accepted", "HarvestHub · Today"],
                ["New recommendations", "3 problems match your interests"],
                ["Team invitation received", "OpenCampus · Yesterday"],
              ].map(([title, detail]) => (
                <button
                  key={title}
                  type="button"
                  className="flex w-full items-start gap-3 py-3 text-left transition hover:opacity-80 first:pt-1 last:pb-0 cursor-pointer"
                  onClick={() => go("/developer/notifications")}
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#238b8d]" />
                  <span>
                    <strong className="block text-sm font-medium text-[#1d2935]">{title}</strong>
                    <span className="text-xs text-slate-500">{detail}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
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
