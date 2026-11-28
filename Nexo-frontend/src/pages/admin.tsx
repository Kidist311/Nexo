import { useState } from "react";
import { useAuth } from "../lib/auth";
import { categories } from "../lib/data";
import { useFeedback } from "../lib/feedback";
import { navigate } from "../lib/router";
import { ROLE_LABEL, type Submission, type SubmissionStatus } from "../lib/types";
import { Field, Heading, Icon, Modal, StatusBadge, input, primary, secondary } from "../lib/ui";

const go = (path: string) => {
  navigate(path);
  window.scrollTo(0, 0);
};

export function AdminOverview() {
  const { users } = useAuth();
  const submissions = users.flatMap((user) => user.submissions);
  const pending = submissions.filter((item) => item.status === "Pending Review");
  return (
    <>
      <Heading title="Platform overview" subtitle="NEXO administration · local preview data" />
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          ["Registered users", users.length, "users"],
          ["Problem submissions", submissions.length, "folder"],
          ["Pending review", pending.length, "clock"],
          ["Open reports", 0, "shield"],
        ].map(([label, value, icon]) => (
          <div key={String(label)} className="rounded-xl border border-slate-200 bg-white p-6">
            <span className="flex items-center gap-2 text-sm text-slate-600">
              <Icon name={String(icon)} className="h-4 w-4 text-teal-700" />
              {label}
            </span>
            <strong className="mt-3 block text-3xl">{value}</strong>
          </div>
        ))}
      </div>
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">Pending moderation queue</h2>
          <button className={secondary} onClick={() => go("/admin/submissions")}>
            Review all submissions
          </button>
        </div>
        {pending.length === 0 && (
          <p className="text-sm text-slate-600">No submissions are waiting for review.</p>
        )}
        {pending.map((submission) => (
          <div
            key={submission.id}
            className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 py-5"
          >
            <div>
              <h3 className="font-medium">{submission.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{submission.category} · Pending review</p>
            </div>
            <button className={primary} onClick={() => go("/admin/submissions")}>
              Review
            </button>
          </div>
        ))}
      </section>
    </>
  );
}

export function AdminUsersPage() {
  const { users } = useAuth();
  return (
    <>
      <Heading title="Users" subtitle="Mock accounts registered in this browser." />
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-5">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead>
            <tr>
              {["User", "Email", "Role", "Registered", "Status"].map((heading) => (
                <th key={heading} className="p-4 text-slate-600">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-t border-slate-100">
                <td className="p-4 font-medium">{user.fullName}</td>
                <td className="p-4">{user.email}</td>
                <td className="p-4">{ROLE_LABEL[user.role]}</td>
                <td className="p-4">
                  {new Date(user.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </td>
                <td className="p-4 text-teal-800">Mock account</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export function AdminSubmissionsPage() {
  const { users, updateSubmission } = useAuth();
  const { notify } = useFeedback();
  const [modal, setModal] = useState<{ submission: Submission; owner: string } | null>(null);
  const rows = users.flatMap((user) =>
    user.submissions.map((submission) => ({ submission, owner: user.fullName })),
  );
  const decide = (submission: Submission, status: SubmissionStatus, feedback?: string) => {
    updateSubmission(submission.id, { status, feedback });
    notify(`Submission ${status.toLowerCase()} in this preview.`);
    setModal(null);
  };
  return (
    <>
      <Heading
        title="Problem moderation"
        subtitle="Review mock submissions from contributor accounts."
      />
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        {!rows.length && <p className="text-sm text-slate-600">No submissions to moderate.</p>}
        {rows.map(({ submission, owner }) => (
          <div
            key={`${owner}-${submission.id}`}
            className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 py-5 first:border-0"
          >
            <div className="min-w-0">
              <h3 className="font-medium">{submission.title}</h3>
              <p className="mt-1 text-sm text-slate-600">
                {owner} · {submission.category} · {submission.date}
              </p>
              <div className="mt-2">
                <StatusBadge status={submission.status} />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className={secondary} onClick={() => setModal({ submission, owner })}>
                Review
              </button>
              <button className={primary} onClick={() => decide(submission, "Approved")}>
                Approve
              </button>
              <button className={secondary} onClick={() => setModal({ submission, owner })}>
                Request changes
              </button>
              <button className={secondary} onClick={() => decide(submission, "Rejected")}>
                Reject
              </button>
            </div>
          </div>
        ))}
      </section>
      <Modal open={Boolean(modal)} title="Review submission" onClose={() => setModal(null)}>
        {modal && (
          <div className="space-y-4">
            <h3 className="font-semibold">{modal.submission.title}</h3>
            <p className="text-sm leading-6 text-slate-600">{modal.submission.description}</p>
            <p className="text-xs text-slate-500">
              Submitted by {modal.owner} · {modal.submission.category}
            </p>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                const data = new FormData(event.currentTarget);
                decide(modal.submission, "Changes Requested", String(data.get("feedback") || ""));
              }}
            >
              <Field label="Feedback for the contributor" required>
                <textarea name="feedback" rows={4} required className={`${input} mt-2`} />
              </Field>
              <button className={`${primary} mt-4 w-full`}>Request changes</button>
            </form>
          </div>
        )}
      </Modal>
    </>
  );
}

export function AdminPlaceholderPage({ title }: { title: string }) {
  return (
    <>
      <Heading title={title} subtitle={`NEXO administration · ${title.toLowerCase()}`} />
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
        <Icon name="shield" className="mx-auto mb-4 text-teal-700" />
        <h2 className="font-semibold">No {title.toLowerCase()} in this preview session</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
          This area is preserved from the original prototype. Data would be provided by the
          administrative API in a connected deployment.
        </p>
      </div>
    </>
  );
}

export function AdminCategoriesPage() {
  const { notify } = useFeedback();
  const [modal, setModal] = useState(false);
  return (
    <>
      <Heading title="Categories" subtitle="Domains used to organise problems and projects." />
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-5">
        {categories.map((category) => (
          <div
            key={category}
            className="flex items-center justify-between border-b border-slate-100 p-3 last:border-0"
          >
            <span className="text-sm">{category}</span>
            <button className={secondary} onClick={() => setModal(true)}>
              Edit
            </button>
          </div>
        ))}
      </div>
      <Modal open={modal} title="Edit category" onClose={() => setModal(false)}>
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            notify("Category changes are preview only.");
            setModal(false);
          }}
        >
          <Field label="Category name" required>
            <input required className={`${input} mt-2`} />
          </Field>
          <button className={`${primary} w-full`}>Save category</button>
        </form>
      </Modal>
    </>
  );
}

export function AdminSettingsPage() {
  const { notify } = useFeedback();
  return (
    <>
      <Heading title="Admin settings" subtitle="Preview preferences for the administrator demo." />
      <form
        className="max-w-2xl space-y-5 rounded-xl border border-slate-200 bg-white p-6"
        onSubmit={(event) => {
          event.preventDefault();
          notify("Administrator preferences saved for this preview.");
        }}
      >
        <Field label="Display name">
          <input className={`${input} mt-2`} defaultValue="NEXO Administrator" />
        </Field>
        {["Email moderation alerts", "Weekly activity summary"].map((label) => (
          <label key={label} className="flex min-h-11 items-center justify-between gap-3 text-sm">
            {label}
            <input type="checkbox" defaultChecked className="h-5 w-5 accent-teal-700" />
          </label>
        ))}
        <button className={primary}>Save settings</button>
      </form>
    </>
  );
}
