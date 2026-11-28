import { useState, type FormEvent } from "react";
import { AuthShell } from "../components/WorkspaceLayout";
import { dashboardByRole } from "../lib/data";
import { useAuth } from "../lib/auth";
import { useFeedback } from "../lib/feedback";
import { navigate, useRoute } from "../lib/router";
import type { Role } from "../lib/types";
import { ROLE_LABEL } from "../lib/types";
import { ErrorMessage, Field, Icon, PasswordInput, primary, secondary, input } from "../lib/ui";

const demoAccounts: Array<{
  role: Role;
  email: string;
  password: string;
  name: string;
  icon: string;
}> = [
  {
    role: "DEVELOPER",
    email: "developer@nexo.test",
    password: "Developer123!",
    name: "Alex Morgan",
    icon: "code",
  },
  {
    role: "CONTRIBUTOR",
    email: "contributor@nexo.test",
    password: "Contributor123!",
    name: "Sarah Johnson",
    icon: "bulb",
  },
  {
    role: "ADMIN",
    email: "admin@nexo.test",
    password: "Admin123!",
    name: "NEXO Administrator",
    icon: "shield",
  },
];

export function SignIn() {
  const { signIn, rememberedEmail, rememberEmail } = useAuth();
  const { notify } = useFeedback();
  const route = useRoute();
  const next = route.query.get("next") || "";
  const [role, setRole] = useState<Role | null>(null);
  const [email, setEmail] = useState(rememberedEmail);
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(Boolean(rememberedEmail));
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setError("");
    if (!role) {
      setError("Choose the account type you are signing in as.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    if (!password) {
      setError("Enter your password.");
      return;
    }
    setLoading(true);
    window.setTimeout(() => {
      const result = signIn(email, password, role);
      setLoading(false);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      rememberEmail(email.trim(), remember);
      notify(`Welcome back, ${result.user.fullName.split(" ")[0]}!`);
      const rolePrefix =
        role === "ADMIN" ? "/admin" : role === "CONTRIBUTOR" ? "/contributor" : "/developer";
      navigate(next.startsWith(rolePrefix) ? next : dashboardByRole[role]);
    }, 550);
  };

  const autofill = (account: (typeof demoAccounts)[number]) => {
    setEmail(account.email);
    setPassword(account.password);
    setRole(account.role);
    setError("");
  };

  return (
    <AuthShell
      eyebrow="WELCOME BACK"
      title="Sign in to NEXO."
      subtitle="Choose how you want to continue, then enter your credentials."
    >
      <form className="space-y-4" onSubmit={submit} noValidate>
        <div>
          <span className="mb-2 block text-sm font-medium">
            Continue as<span className="text-teal-700"> *</span>
          </span>
          <div className="grid gap-3 sm:grid-cols-2">
            {(["DEVELOPER", "CONTRIBUTOR"] as const).map((option) => {
              const active = role === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setRole(option);
                    setError("");
                  }}
                  className={`flex min-h-[72px] items-center gap-3 rounded-xl border p-3 text-left text-sm transition cursor-pointer ${
                    active
                      ? "border-teal-500 bg-[#e8f4f2] font-semibold text-teal-900"
                      : "border-[#dce3e7] bg-white text-slate-600 hover:border-teal-300"
                  }`}
                >
                  <span
                    className={`rounded-lg p-2 ${active ? "bg-white text-teal-700" : "bg-slate-50 text-slate-500"}`}
                  >
                    <Icon name={option === "DEVELOPER" ? "code" : "bulb"} />
                  </span>
                  {option === "DEVELOPER" ? "Developer" : "Problem Contributor"}
                </button>
              );
            })}
          </div>
          {role === "ADMIN" && (
            <p className="mt-2 text-xs text-teal-800">Administrator demo selected.</p>
          )}
        </div>
        <Field label="Email address" required>
          <input
            type="email"
            name="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            className={`${input} mt-2`}
          />
        </Field>
        <Field label="Password" required>
          <PasswordInput value={password} onChange={setPassword} />
        </Field>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex min-h-11 items-center gap-2 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
              className="h-4 w-4 accent-teal-700"
            />
            Remember me
          </label>
          <button
            type="button"
            className="min-h-11 text-sm font-medium text-teal-800 cursor-pointer"
            onClick={() => navigate("/forgot-password")}
          >
            Forgot password?
          </button>
        </div>
        <ErrorMessage>{error}</ErrorMessage>
        <button type="submit" className={`${primary} mt-1 w-full`} disabled={loading}>
          {loading ? "Signing in…" : "Sign in"}
          {!loading && <Icon name="arrow" />}
        </button>
      </form>
      <div className="mt-5 flex flex-wrap justify-between gap-3 text-sm text-teal-800">
        <button className="min-h-11 cursor-pointer" onClick={() => navigate("/signup")}>
          New here? Join NEXO
        </button>
      </div>
      <section className="mt-7 border-t border-slate-100 pt-6">
        <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#344653]">
          <Icon name="shield" className="text-teal-700" />
          Demo accounts
        </div>
        <p className="mb-4 text-xs leading-5 text-slate-600">
          Mock credentials for this frontend prototype. No real accounts or emails are involved.
        </p>
        <div className="space-y-3">
          {demoAccounts.map((account) => (
            <div
              key={account.email}
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#e3e8eb] bg-[#f9fbfb] p-3"
            >
              <div className="text-xs leading-5 text-slate-600">
                <span className="block font-semibold text-[#1d2935]">
                  {ROLE_LABEL[account.role]} · {account.name}
                </span>
                <span className="break-all">{account.email}</span>
                <span className="block break-all">{account.password}</span>
              </div>
              <button
                type="button"
                className={`${secondary} text-xs`}
                onClick={() => {
                  autofill(account);
                  notify(`${ROLE_LABEL[account.role]} credentials filled in.`);
                }}
              >
                <Icon name={account.icon} className="h-4 w-4" />
                Use account
              </button>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs leading-5 text-slate-500">
          Administrator access is a separate demo and is not available through public signup.
        </p>
      </section>
    </AuthShell>
  );
}
