import { useState, type FormEvent, type ReactNode } from "react";
import { useAuth } from "../lib/auth";
import { categories, notificationsForRole } from "../lib/data";
import { useFeedback } from "../lib/feedback";
import { usePreview } from "../lib/preview";
import { navigate, useRoute } from "../lib/router";
import { dashboardByRole } from "../lib/data";
import type { Item, Role } from "../lib/types";
import {
  Heading,
  Icon,
  Modal,
  SuccessMessage,
  ErrorMessage,
  Field,
  btn,
  input,
  primary,
  secondary,
} from "../lib/ui";

const go = (path: string) => {
  navigate(path);
  window.scrollTo(0, 0);
};

export function SubmitProblemPage({ base }: { base: "/developer" | "/contributor" }) {
  const { user, addSubmission, updateSubmission } = useAuth();
  const { notify } = useFeedback();
  const route = useRoute();
  const editId = Number(route.query.get("edit")) || 0;
  const existing = user?.submissions.find((submission) => submission.id === editId);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fields = [
    "Title",
    "Description",
    "Category",
    "Domain",
    "Affected stakeholders",
    "Background and context",
    "Observed impact",
    "Location (optional)",
    "Supporting references",
    "Source information",
  ];

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    const data = new FormData(event.currentTarget);
    const title = String(data.get("Title") || "").trim();
    const description = String(data.get("Description") || "").trim();
    if (!title || !description) {
      setError("A title and description are required.");
      return;
    }
    setLoading(true);
    window.setTimeout(() => {
      const payload = {
        title,
        description,
        category: String(data.get("Category") || "Healthcare"),
        domain: String(data.get("Domain") || ""),
        stakeholders: String(data.get("Affected stakeholders") || ""),
      };
      if (existing) {
        updateSubmission(existing.id, {
          title: payload.title,
          description: payload.description,
          category: payload.category,
        });
        notify("Submission updated and returned to review.");
      } else {
        addSubmission(payload);
        notify("Problem submitted for review in this preview session.");
      }
      setLoading(false);
      go(`${base}/submission-complete`);
    }, 500);
  };

  return (
    <>
      <Heading
        title={existing ? "Edit your problem submission" : "Bring a real problem to light"}
        subtitle={
          existing
            ? "Update the details below and send it back for review."
            : "Help builders understand a challenge worth solving. Submissions are reviewed before publication."
        }
        action={
          <button className={secondary} onClick={() => go(`${base}/submissions`)}>
            Back to submissions
          </button>
        }
      />
      <form
        className="max-w-4xl space-y-6 rounded-xl border border-slate-200 bg-white p-6 lg:p-8"
        onSubmit={submit}
      >
        <div className="rounded-lg bg-teal-50 p-4 text-sm leading-6 text-teal-900">
          Local preview: submissions demonstrate the workflow, not public publication or a live
          review service.
        </div>
        {fields.map((field, index) => (
          <Field key={field} label={field} required={!field.includes("optional")}>
            {field === "Category" ? (
              <select
                name={field}
                className={`${input} mt-2`}
                defaultValue={existing?.category || undefined}
              >
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            ) : ["Description", "Background and context", "Observed impact"].includes(field) ? (
              <textarea
                required={!field.includes("optional")}
                name={field}
                rows={3}
                className={`${input} mt-2`}
                placeholder={`Describe ${field.toLowerCase()}...`}
                defaultValue={
                  field === "Description"
                    ? existing?.description
                    : field === "Background and context"
                      ? existing?.description
                      : undefined
                }
              />
            ) : (
              <input
                required={!field.includes("optional")}
                name={field}
                className={`${input} mt-2`}
                defaultValue={
                  field === "Title"
                    ? existing?.title
                    : field === "Domain"
                      ? existing?.domain
                      : field === "Affected stakeholders"
                        ? existing?.stakeholders
                        : undefined
                }
                placeholder={
                  index === 0 ? "A clear, descriptive title" : `Add ${field.toLowerCase()}`
                }
              />
            )}
          </Field>
        ))}
        <ErrorMessage>{error}</ErrorMessage>
        <div className="flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-6">
          <button
            type="button"
            className={secondary}
            onClick={(event) => {
              const form = event.currentTarget.form as HTMLFormElement | null;
              if (!form) return;
              try {
                window.localStorage.setItem(
                  "nexo-draft",
                  JSON.stringify(Object.fromEntries(new FormData(form))),
                );
                notify("Draft saved on this device.");
              } catch {
                notify("Browser storage is unavailable.");
              }
            }}
          >
            Save draft locally
          </button>
          <button className={primary} type="submit" disabled={loading}>
            {loading ? "Submitting…" : existing ? "Resubmit for review" : "Submit for review"}
            {!loading && <Icon name="arrow" />}
          </button>
        </div>
      </form>
    </>
  );
}

export function CreateProjectPage() {
  const { user } = useAuth();
  const { addProject } = usePreview();
  const { notify } = useFeedback();
  const [error, setError] = useState("");
  const [modal, setModal] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = String(data.get("Title") || "").trim();
    if (!title) return setError("Give your project a title.");
    const item: Item = {
      id: Date.now(),
      title,
      description: String(data.get("Objectives") || ""),
      category: String(data.get("Category") || "Healthcare"),
      tags: String(data.get("Required skills") || "")
        .split(",")
        .map((value) => value.trim())
        .filter(Boolean),
      source: user?.fullName || "You",
      color: "bg-teal-50 text-teal-800",
    };
    addProject(item);
    notify("Project opportunity created in this preview session.");
    go("/developer/submission-complete?kind=project");
  };

  return (
    <>
      <Heading
        title="Create a project opportunity"
        subtitle="Share your vision and bring the right people together. Build elsewhere, connect here."
        action={
          <button className={secondary} onClick={() => go("/developer/projects")}>
            Back to projects
          </button>
        }
      />
      <form
        className="max-w-4xl space-y-6 rounded-xl border border-slate-200 bg-white p-6 lg:p-8"
        onSubmit={submit}
      >
        <div className="rounded-lg bg-teal-50 p-4 text-sm leading-6 text-teal-900">
          Local preview: projects are stored in this browser and appear in your Explore Projects and
          My Teams pages.
        </div>
        {[
          "Title",
          "Objectives",
          "Category",
          "Required skills",
          "Technologies",
          "Experience level",
        ].map((field) => (
          <Field key={field} label={field} required={field !== "Technologies"}>
            {field === "Category" ? (
              <select name={field} className={`${input} mt-2`}>
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            ) : field === "Objectives" ? (
              <textarea
                name={field}
                rows={4}
                required
                className={`${input} mt-2`}
                placeholder="What are you hoping to build?"
              />
            ) : (
              <input
                name={field}
                required={field !== "Technologies"}
                className={`${input} mt-2`}
                placeholder={`Add ${field.toLowerCase()}`}
              />
            )}
          </Field>
        ))}
        <ErrorMessage>{error}</ErrorMessage>
        <div className="flex justify-end gap-3 border-t border-slate-100 pt-6">
          <button type="button" className={secondary} onClick={() => setModal(true)}>
            How team formation works
          </button>
          <button className={primary}>Publish opportunity</button>
        </div>
      </form>
      <Modal open={modal} title="Team formation" onClose={() => setModal(false)}>
        <p className="text-sm leading-7 text-slate-600">
          NEXO helps people discover shared interests and express interest in working together.
          There is no hiring, bidding, payment, or chat in this prototype.
        </p>
        <button className={`${primary} mt-5`} onClick={() => setModal(false)}>
          Got it
        </button>
      </Modal>
    </>
  );
}

export function SubmissionCompletePage({ base }: { base: "/developer" | "/contributor" }) {
  const route = useRoute();
  const isProject = route.query.get("kind") === "project";
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-10 text-center">
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-800">
        <Icon name="check" className="h-8 w-8" />
      </span>
      <h1 className="mt-6 text-2xl font-semibold">
        {isProject ? "Your opportunity is ready." : "A new possibility begins."}
      </h1>
      <p className="my-4 text-sm leading-7 text-slate-600">
        {isProject
          ? "Your project opportunity has been added to this preview session."
          : "Your submission has been added to this preview session. Real publication and administrative review require a connected backend."}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          className={primary}
          onClick={() =>
            go(base === "/contributor" ? "/contributor/submissions" : "/developer/projects")
          }
        >
          {isProject ? "View projects" : "View my submissions"}
        </button>
        <button
          className={secondary}
          onClick={() =>
            go(base === "/contributor" ? "/contributor/dashboard" : "/developer/dashboard")
          }
        >
          Back to dashboard
        </button>
      </div>
    </div>
  );
}

export function NotificationsPage({ role }: { role: Role }) {
  const { notificationsRead, markNotificationsRead } = usePreview();
  const notifications = notificationsForRole(role);
  return (
    <>
      <Heading
        title="Your latest updates"
        subtitle={
          role === "CONTRIBUTOR"
            ? "Submission reviews and developer interest, all in one place."
            : "Stay connected to the possibilities around you."
        }
        action={
          <button
            className={secondary}
            onClick={markNotificationsRead}
            disabled={notificationsRead}
          >
            {notificationsRead ? "All caught up" : "Mark all as read"}
          </button>
        }
      />
      <div className="space-y-3">
        {notifications.map((notification) => (
          <button
            key={notification.id}
            type="button"
            className={`flex w-full items-center gap-4 rounded-xl border p-5 text-left cursor-pointer ${notificationsRead ? "border-slate-200 bg-white" : "border-teal-100 bg-[#f0f8f6]"}`}
            onClick={() => notification.target && go(notification.target)}
          >
            <span className="rounded-full bg-white p-3 text-teal-700">
              <Icon name={notification.icon} />
            </span>
            <span>
              <strong className="block text-sm font-medium">{notification.title}</strong>
              <span className="mt-1 block text-xs text-slate-600">{notification.detail}</span>
            </span>
            <span className="ml-auto hidden shrink-0 text-xs text-slate-500 sm:block">
              {notification.time}
            </span>
            <Icon name="chevron" className="ml-2 h-4 w-4 text-teal-700" />
          </button>
        ))}
      </div>
      <p className="mt-5 text-xs leading-5 text-slate-500">
        {role === "CONTRIBUTOR"
          ? "Contributor notifications only show submission and interest updates."
          : "Developer notifications only show collaboration and opportunity updates."}
      </p>
    </>
  );
}

export function UnauthorizedPage() {
  const { user } = useAuth();
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-10 text-center">
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-50 text-amber-800">
        <Icon name="shield" className="h-8 w-8" />
      </span>
      <h1 className="mt-6 text-2xl font-semibold">That area isn’t available to your role.</h1>
      <p className="my-4 text-sm leading-7 text-slate-600">
        You are signed in as a{" "}
        {user?.role === "CONTRIBUTOR"
          ? "Problem Contributor"
          : user?.role === "ADMIN"
            ? "Administrator"
            : "Developer"}
        . Choose a page from your own workspace instead.
      </p>
      <button className={primary} onClick={() => go(user ? dashboardByRole[user.role] : "/login")}>
        Go to my dashboard
        <Icon name="arrow" />
      </button>
    </div>
  );
}

export function InlineNotice({ children }: { children: ReactNode }) {
  return <SuccessMessage>{children}</SuccessMessage>;
}

export { btn };
