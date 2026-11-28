import { useState, type FormEvent } from "react";
import { statusCounts, useAuth } from "../lib/auth";
import { interestedDevelopers } from "../lib/data";
import { useFeedback } from "../lib/feedback";
import { navigate, useRoute } from "../lib/router";
import type { ContributorType, Submission, SubmissionStatus } from "../lib/types";
import {
  Avatar,
  Badge,
  Heading,
  Icon,
  Modal,
  Section,
  StatusBadge,
  Field,
  input,
  primary,
  secondary,
} from "../lib/ui";

const go = (path: string) => {
  navigate(path);
  window.scrollTo(0, 0);
};

const statuses: SubmissionStatus[] = [
  "Draft",
  "Pending Review",
  "Approved",
  "Rejected",
  "Changes Requested",
];

function SubmissionActions({ submission }: { submission: Submission }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button className={secondary} onClick={() => go(`/contributor/submissions/${submission.id}`)}>
        View Details
      </button>
      {(submission.status === "Draft" || submission.status === "Changes Requested") && (
        <button
          className={secondary}
          onClick={() => go(`/contributor/submit-problem?edit=${submission.id}`)}
        >
          Edit
        </button>
      )}
      {submission.feedback && (
        <button
          className={secondary}
          onClick={() => go(`/contributor/submissions/${submission.id}?feedback=1`)}
        >
          View Review Feedback
        </button>
      )}
    </div>
  );
}

function SubmissionTable({ submissions }: { submissions: Submission[] }) {
  if (!submissions.length) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center">
        <Icon name="folder" className="mx-auto mb-4 text-teal-700" />
        <h3 className="font-semibold">No submissions yet</h3>
        <p className="my-2 text-sm text-slate-600">
          Share a real-world problem to start the review workflow.
        </p>
        <button className={primary} onClick={() => go("/contributor/submit-problem")}>
          Submit a problem
        </button>
      </div>
    );
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[680px] text-left text-sm">
        <thead>
          <tr className="text-xs uppercase tracking-wide text-slate-500">
            {["Problem title", "Category", "Submitted", "Status", "Actions"].map((heading) => (
              <th key={heading} className="border-b border-slate-100 p-3 font-medium">
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {submissions.map((submission) => (
            <tr key={submission.id} className="border-b border-slate-100 last:border-0">
              <td className="max-w-[260px] p-3">
                <button
                  className="text-left font-medium text-[#1d2935] hover:text-teal-800 cursor-pointer"
                  onClick={() => go(`/contributor/submissions/${submission.id}`)}
                >
                  {submission.title}
                </button>
              </td>
              <td className="p-3 text-slate-600">{submission.category}</td>
              <td className="p-3 text-slate-600">{submission.date}</td>
              <td className="p-3">
                <StatusBadge status={submission.status} />
              </td>
              <td className="p-3">
                <SubmissionActions submission={submission} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ContributorDashboard() {
  const { user } = useAuth();
  const submissions = user?.submissions || [];
  const firstName = (user?.fullName || "Contributor").split(" ")[0];
  const counts = statusCounts(submissions);
  const stats = [
    {
      label: "Total Submitted Problems",
      value: submissions.length,
      icon: "folder",
      color: "bg-teal-50 text-teal-700",
    },
    {
      label: "Pending Review",
      value: counts.find((count) => count.status === "Pending Review")?.count || 0,
      icon: "clock",
      color: "bg-amber-50 text-amber-800",
    },
    {
      label: "Approved Problems",
      value: counts.find((count) => count.status === "Approved")?.count || 0,
      icon: "check",
      color: "bg-emerald-50 text-emerald-800",
    },
    {
      label: "Rejected Submissions",
      value: counts.find((count) => count.status === "Rejected")?.count || 0,
      icon: "close",
      color: "bg-rose-50 text-rose-700",
    },
  ];
  const [profilePerson, setProfilePerson] = useState<(typeof interestedDevelopers)[number] | null>(
    null,
  );

  return (
    <>
      <Heading
        title={`Welcome back, ${firstName}!`}
        subtitle="Manage your submissions and connect with developers interested in solving real-world problems."
        action={
          <button className={primary} onClick={() => go("/contributor/submit-problem")}>
            <Icon name="plus" className="h-4 w-4" />
            Submit a problem
          </button>
        }
      />
      <div className="mb-7 grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map((stat) => (
          <button
            key={stat.label}
            type="button"
            onClick={() => go("/contributor/submissions")}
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
      <div className="grid min-w-0 gap-7 xl:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0">
          <Section
            title="Submission overview"
            label="My submissions"
            onViewAll={() => go("/contributor/submissions")}
          >
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {counts.map(({ status, count }) => (
                <button
                  key={status}
                  type="button"
                  onClick={() =>
                    go(`/contributor/submissions?status=${encodeURIComponent(status)}`)
                  }
                  className="rounded-xl border border-[#e3e8eb] bg-white p-4 text-left hover:border-teal-300 cursor-pointer"
                >
                  <StatusBadge status={status} />
                  <strong className="mt-4 block text-2xl">{count}</strong>
                  <span className="mt-1 block text-xs text-slate-600">submissions</span>
                </button>
              ))}
            </div>
          </Section>
          <Section
            title="Recent submissions"
            label="View all"
            onViewAll={() => go("/contributor/submissions")}
          >
            <div className="rounded-xl border border-[#e3e8eb] bg-white p-5">
              <SubmissionTable submissions={submissions.slice(0, 4)} />
            </div>
          </Section>
        </div>
        <div className="min-w-0">
          <Section
            title="Developer interest"
            label="View all"
            onViewAll={() => go("/contributor/developer-interest")}
          >
            <div className="space-y-4 rounded-xl border border-[#e3e8eb] bg-white p-5">
              {interestedDevelopers.slice(0, 3).map((developer) => (
                <div
                  key={developer.name}
                  className="border-b border-slate-100 pb-4 last:border-0 last:pb-0"
                >
                  <div className="flex items-center gap-3">
                    <Avatar name={developer.name} color={developer.color} />
                    <div className="min-w-0">
                      <strong className="block text-sm font-semibold">{developer.name}</strong>
                      <span className="text-xs text-slate-600">{developer.experience}</span>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-5 text-slate-600">
                    Interested in <span className="font-medium">{developer.problem}</span>
                  </p>
                  <button
                    type="button"
                    className="mt-2 min-h-11 text-sm font-medium text-teal-800 cursor-pointer"
                    onClick={() => setProfilePerson(developer)}
                  >
                    View profile →
                  </button>
                </div>
              ))}
            </div>
          </Section>
          <Section title="Recent activity">
            <div className="rounded-xl border border-[#e3e8eb] bg-white p-5">
              {[
                ["check", "Problem submitted successfully", "Your latest draft was saved."],
                ["check", "Submission approved", "Rural clinic appointment gaps · Sep 12"],
                ["close", "Submission rejected", "Food waste redistribution · Jul 09"],
                ["bulb", "Changes requested", "Campus resource discovery · Aug 21"],
                ["users", "Developer expressed interest", "Emily Rodriguez · Today"],
              ].map(([icon, title, detail]) => (
                <button
                  key={title}
                  type="button"
                  className="flex w-full gap-3 border-b border-slate-100 py-3 text-left last:border-0 cursor-pointer"
                  onClick={() => go("/contributor/notifications")}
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
      <Modal
        open={Boolean(profilePerson)}
        title={`${profilePerson?.name || ""} · Developer profile`}
        onClose={() => setProfilePerson(null)}
      >
        {profilePerson && (
          <div className="space-y-4 text-sm leading-7 text-slate-600">
            <div className="flex items-center gap-3">
              <Avatar name={profilePerson.name} color={profilePerson.color} size="h-14 w-14" />
              <div>
                <strong className="block text-base text-[#1d2935]">{profilePerson.name}</strong>
                <span>{profilePerson.experience} developer</span>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-[#1d2935]">Skills</h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {profilePerson.skills.map((skill) => (
                  <Badge key={skill}>{skill}</Badge>
                ))}
              </div>
            </div>
            <p>
              <strong className="text-[#1d2935]">Relevant problem:</strong> {profilePerson.problem}
            </p>
            <p className="rounded-lg bg-[#f5faf8] p-4 text-sm">{profilePerson.note}</p>
            <p className="text-xs text-slate-500">
              Interest is shown as a preview profile; no messaging or hiring tools are included.
            </p>
          </div>
        )}
      </Modal>
    </>
  );
}

export function SubmissionsPage() {
  const { user } = useAuth();
  const initial = useRoute().query.get("status") || "All";
  const [filter, setFilter] = useState(
    statuses.includes(initial as SubmissionStatus) ? initial : "All",
  );
  const submissions = user?.submissions || [];
  const filtered =
    filter === "All" ? submissions : submissions.filter((item) => item.status === filter);
  return (
    <>
      <Heading
        title="My submissions"
        subtitle="Track review statuses and respond when changes are requested."
        action={
          <button className={primary} onClick={() => go("/contributor/submit-problem")}>
            <Icon name="plus" />
            Submit a problem
          </button>
        }
      />
      <div className="mb-5 flex flex-wrap gap-2" role="tablist">
        {["All", ...statuses].map((status) => (
          <button
            key={status}
            role="tab"
            aria-selected={filter === status}
            className={filter === status ? primary : secondary}
            onClick={() => setFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-[#e3e8eb] bg-white p-5">
        <SubmissionTable submissions={filtered} />
      </div>
    </>
  );
}

export function SubmissionDetailPage({ id }: { id: string }) {
  const { user } = useAuth();
  const route = useRoute();
  const submission = user?.submissions.find((item) => String(item.id) === id);
  if (!submission) {
    return (
      <div className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-white p-10 text-center">
        <h1 className="text-xl font-semibold">Submission not found</h1>
        <p className="my-3 text-sm text-slate-600">
          It may have been removed in this preview session.
        </p>
        <button className={primary} onClick={() => go("/contributor/submissions")}>
          Back to submissions
        </button>
      </div>
    );
  }
  return (
    <>
      <button className={`${secondary} mb-4`} onClick={() => go("/contributor/submissions")}>
        ← Back to submissions
      </button>
      <Heading
        title={submission.title}
        subtitle={`${submission.category} · Submitted ${submission.date}`}
        action={<StatusBadge status={submission.status} />}
      />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="space-y-5">
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="mb-3 text-lg font-semibold">Problem description</h2>
            <p className="text-sm leading-7 text-slate-600">{submission.description}</p>
          </section>
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="mb-3 text-lg font-semibold">Context</h2>
            <p className="text-sm leading-7 text-slate-600">
              <strong>Domain:</strong> {submission.domain || "Not provided"}
              <br />
              <strong>Affected stakeholders:</strong> {submission.stakeholders || "Not provided"}
            </p>
          </section>
          {submission.feedback && (
            <section className="rounded-xl border border-[#bcded7] bg-[#eef7f4] p-6">
              <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-teal-900">
                <Icon name="spark" />
                Review feedback
              </h2>
              {route.query.get("feedback") && (
                <p className="mb-3 text-xs text-teal-800">
                  Jumped here from “View Review Feedback”.
                </p>
              )}
              <p className="text-sm leading-7 text-slate-700">{submission.feedback}</p>
            </section>
          )}
        </div>
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold">Actions</h2>
          <SubmissionActions submission={submission} />
          <p className="text-xs leading-5 text-slate-500">
            Editing is available for drafts and submissions where changes were requested.
          </p>
        </div>
      </div>
    </>
  );
}

export function DeveloperInterestPage() {
  const [person, setPerson] = useState<(typeof interestedDevelopers)[number] | null>(null);
  return (
    <>
      <Heading
        title="Developer interest"
        subtitle="Developers who want to explore solutions to your approved problems."
      />
      <div className="mb-5 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm leading-6 text-teal-900">
        These are preview profiles showing interest in submitted problems. This is not a hiring,
        bidding, or messaging marketplace.
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {interestedDevelopers.map((developer) => (
          <article key={developer.name} className="rounded-xl border border-[#e3e8eb] bg-white p-5">
            <div className="flex items-start justify-between">
              <Avatar name={developer.name} color={developer.color} size="h-12 w-12" />
              <Badge tone="teal">{developer.experience}</Badge>
            </div>
            <h3 className="mt-4 font-semibold">{developer.name}</h3>
            <div className="my-4 flex flex-wrap gap-1.5">
              {developer.skills.map((skill) => (
                <Badge key={skill}>{skill}</Badge>
              ))}
            </div>
            <p className="text-xs leading-5 text-slate-600">
              <strong className="text-[#1d2935]">Relevant problem:</strong> {developer.problem}
            </p>
            <button className={`${secondary} mt-4 w-full`} onClick={() => setPerson(developer)}>
              View Profile
              <Icon name="arrow" className="h-4 w-4" />
            </button>
          </article>
        ))}
      </div>
      <Modal
        open={Boolean(person)}
        title={`${person?.name || ""} · Profile`}
        onClose={() => setPerson(null)}
      >
        {person && (
          <div className="space-y-4 text-sm leading-7 text-slate-600">
            <div className="flex items-center gap-3">
              <Avatar name={person.name} color={person.color} size="h-14 w-14" />
              <div>
                <strong className="block text-base text-[#1d2935]">{person.name}</strong>
                <span>{person.experience} · Interested developer</span>
              </div>
            </div>
            <p>
              <strong className="text-[#1d2935]">Skills:</strong> {person.skills.join(", ")}
            </p>
            <p>
              <strong className="text-[#1d2935]">Relevant problem:</strong> {person.problem}
            </p>
            <p className="rounded-lg bg-[#f5faf8] p-4">{person.note}</p>
          </div>
        )}
      </Modal>
    </>
  );
}

export function ContributorProfilePage() {
  const { user, updateProfile } = useAuth();
  const { notify } = useFeedback();
  const profile = user?.profile.contributor;
  const isIndividual = profile?.contributorType === "Individual" || !profile?.organizationName;
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    contributorType: (profile?.contributorType || "Individual") as ContributorType,
    fullName: profile?.fullName || user?.fullName || "",
    biography: profile?.biography || "",
    areaOfInterest: profile?.areaOfInterest || "",
    organizationName: profile?.organizationName || "",
    organizationType: profile?.organizationType || profile?.contributorType || "",
    industry: profile?.industry || "",
    website: profile?.website || "",
    organizationDescription: profile?.organizationDescription || "",
  });
  const toggleIndividual = (value: ContributorType) => {
    setForm({
      ...form,
      contributorType: value,
      organizationType: value === "Individual" ? "" : value,
    });
  };
  const save = (event: FormEvent) => {
    event.preventDefault();
    updateProfile({
      fullName:
        form.contributorType === "Individual" ? form.fullName.trim() : form.organizationName.trim(),
      contributor: {
        contributorType: form.contributorType,
        fullName: form.contributorType === "Individual" ? form.fullName.trim() : "",
        biography:
          form.contributorType === "Individual"
            ? form.biography.trim()
            : form.organizationDescription.trim(),
        areaOfInterest: form.contributorType === "Individual" ? form.areaOfInterest.trim() : "",
        organizationName: form.contributorType === "Individual" ? "" : form.organizationName.trim(),
        organizationType: form.contributorType === "Individual" ? "" : form.organizationType,
        industry: form.contributorType === "Individual" ? "" : form.industry.trim(),
        website: form.website.trim(),
        organizationDescription:
          form.contributorType === "Individual" ? "" : form.organizationDescription.trim(),
      },
    });
    setEditing(false);
    notify("Contributor profile updated.");
  };
  const details: Array<[string, string]> = isIndividual
    ? [
        ["Name", profile?.fullName || user?.fullName || ""],
        ["Contributor type", profile?.contributorType || "Individual"],
        ["Biography", profile?.biography || "Not added yet"],
        ["Area of interest", profile?.areaOfInterest || "Not added yet"],
        ["Website", profile?.website || "Not added yet"],
      ]
    : [
        ["Organization name", profile?.organizationName || "Not added yet"],
        ["Contributor type", profile?.contributorType || "Not added yet"],
        ["Organization type", profile?.organizationType || "Not added yet"],
        ["Industry / domain", profile?.industry || "Not added yet"],
        ["Website", profile?.website || "Not added yet"],
        ["Description", profile?.organizationDescription || "Not added yet"],
      ];

  return (
    <>
      <Heading
        title="My profile"
        subtitle="How your contributor identity appears alongside your problems."
      />
      <div className="max-w-3xl rounded-2xl border border-slate-200 bg-white p-7">
        <div className="-mx-7 -mt-7 mb-[-40px] h-36 rounded-t-2xl bg-[#dfeee8]" />
        <div className="relative">
          <Avatar
            name={
              isIndividual
                ? profile?.fullName || user?.fullName || "Contributor"
                : profile?.organizationName || "Organization"
            }
            size="h-24 w-24 border-4 border-white"
          />
          <h2 className="mt-4 text-2xl font-semibold">
            {isIndividual ? profile?.fullName || user?.fullName : profile?.organizationName}
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            {profile?.contributorType || "Individual"} · Problem Contributor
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
          <h2 className="text-lg font-semibold">Edit contributor profile</h2>
          <Field label="Contributor type">
            <select
              className={`${input} mt-2`}
              value={form.contributorType}
              onChange={(event) => toggleIndividual(event.target.value as ContributorType)}
            >
              {[
                "Individual",
                "Business",
                "Startup",
                "University",
                "NGO",
                "Community",
                "Other Organization",
              ].map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </Field>
          {form.contributorType === "Individual" ? (
            <>
              <Field label="Full name" required>
                <input
                  className={`${input} mt-2`}
                  value={form.fullName}
                  onChange={(event) => setForm({ ...form, fullName: event.target.value })}
                />
              </Field>
              <Field label="Biography">
                <textarea
                  rows={3}
                  className={`${input} mt-2`}
                  value={form.biography}
                  onChange={(event) => setForm({ ...form, biography: event.target.value })}
                />
              </Field>
              <Field label="Area of interest">
                <input
                  className={`${input} mt-2`}
                  value={form.areaOfInterest}
                  onChange={(event) => setForm({ ...form, areaOfInterest: event.target.value })}
                />
              </Field>
            </>
          ) : (
            <>
              <Field label="Organization name" required>
                <input
                  className={`${input} mt-2`}
                  value={form.organizationName}
                  onChange={(event) => setForm({ ...form, organizationName: event.target.value })}
                />
              </Field>
              <Field label="Organization type">
                <input
                  className={`${input} mt-2`}
                  value={form.organizationType}
                  onChange={(event) => setForm({ ...form, organizationType: event.target.value })}
                />
              </Field>
              <Field label="Industry or domain">
                <input
                  className={`${input} mt-2`}
                  value={form.industry}
                  onChange={(event) => setForm({ ...form, industry: event.target.value })}
                />
              </Field>
              <Field label="Short organization description">
                <textarea
                  rows={3}
                  className={`${input} mt-2`}
                  value={form.organizationDescription}
                  onChange={(event) =>
                    setForm({ ...form, organizationDescription: event.target.value })
                  }
                />
              </Field>
            </>
          )}
          <Field label="Website">
            <input
              className={`${input} mt-2`}
              value={form.website}
              onChange={(event) => setForm({ ...form, website: event.target.value })}
            />
          </Field>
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

export function ContributorSettingsPage() {
  const { notify } = useFeedback();
  const { user } = useAuth();
  const [tab, setTab] = useState("Account");
  return (
    <>
      <Heading title="Settings" subtitle="Manage your contributor account and preferences." />
      <div className="mb-6 flex flex-wrap gap-2" role="tablist">
        {["Account", "Notifications", "Password"].map((value) => (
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
        {tab === "Account" && (
          <>
            <Field label="Full name">
              <input className={`${input} mt-2`} defaultValue={user?.fullName || ""} />
            </Field>
            <Field label="Email">
              <input type="email" className={`${input} mt-2`} defaultValue={user?.email || ""} />
            </Field>
          </>
        )}
        {tab === "Password" && (
          <>
            <Field label="Current password">
              <input type="password" className={`${input} mt-2`} />
            </Field>
            <Field label="New password">
              <input type="password" className={`${input} mt-2`} />
            </Field>
          </>
        )}
        {tab === "Notifications" &&
          ["Problem review updates", "Developer interest", "New recommendations"].map((label) => (
            <label key={label} className="flex min-h-11 items-center justify-between gap-3 text-sm">
              {label}
              <input type="checkbox" defaultChecked className="h-5 w-5 accent-teal-700" />
            </label>
          ))}
        <button className={primary}>Save preferences</button>
        <p className="text-xs leading-5 text-slate-600">
          Preview only. To change your mock password, use the forgot password flow from sign in.
        </p>
      </form>
    </>
  );
}
