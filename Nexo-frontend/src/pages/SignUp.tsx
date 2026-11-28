import { useState, type FormEvent } from "react";
import { AuthShell } from "../components/WorkspaceLayout";
import { useAuth } from "../lib/auth";
import { useFeedback } from "../lib/feedback";
import { navigate } from "../lib/router";
import { ErrorMessage, Field, Icon, PasswordInput, primary, input } from "../lib/ui";

type SignupRole = "DEVELOPER" | "CONTRIBUTOR";

export function SignUp() {
  const { signUp } = useAuth();
  const { notify } = useFeedback();
  const [role, setRole] = useState<SignupRole | null>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setError("");
    if (!role) return setError("Select the account type that describes you.");
    if (!fullName.trim()) return setError("Enter your full name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      return setError("Enter a valid email address.");
    if (password.length < 8) return setError("Password must be at least 8 characters long.");
    if (password !== confirmPassword) return setError("Passwords do not match.");
    setLoading(true);
    window.setTimeout(() => {
      const result = signUp({ fullName, email, password, role });
      setLoading(false);
      if (!result.ok) return setError(result.error);
      notify("Account created. Let’s personalise your workspace.");
      navigate(role === "DEVELOPER" ? "/onboarding/developer" : "/onboarding/contributor");
    }, 650);
  };

  return (
    <AuthShell
      eyebrow="JOIN THE COMMUNITY"
      title="Build with purpose."
      subtitle="Create your account and tell us how you want to participate in NEXO."
    >
      <form className="space-y-4" onSubmit={submit} noValidate>
        <div>
          <span className="mb-2 block text-sm font-medium">
            I’m joining as<span className="text-teal-700"> *</span>
          </span>
          <div className="space-y-3">
            <button
              type="button"
              aria-pressed={role === "DEVELOPER"}
              onClick={() => {
                setRole("DEVELOPER");
                setError("");
              }}
              className={`flex w-full gap-4 rounded-xl border p-4 text-left transition cursor-pointer ${
                role === "DEVELOPER"
                  ? "border-teal-500 bg-[#e8f4f2] ring-2 ring-teal-100"
                  : "border-[#dce3e7] bg-white hover:border-teal-300"
              }`}
            >
              <span
                className={`rounded-xl p-3 ${role === "DEVELOPER" ? "bg-white text-teal-700" : "bg-slate-50 text-slate-500"}`}
              >
                <Icon name="code" className="h-6 w-6" />
              </span>
              <span>
                <strong className="block text-sm font-semibold">I’m a Developer</strong>
                <span className="mt-1 block text-xs leading-5 text-slate-600">
                  Discover real-world problems, explore project opportunities, find potential
                  teammates, and build meaningful software projects.
                </span>
              </span>
            </button>
            <button
              type="button"
              aria-pressed={role === "CONTRIBUTOR"}
              onClick={() => {
                setRole("CONTRIBUTOR");
                setError("");
              }}
              className={`flex w-full gap-4 rounded-xl border p-4 text-left transition cursor-pointer ${
                role === "CONTRIBUTOR"
                  ? "border-teal-500 bg-[#e8f4f2] ring-2 ring-teal-100"
                  : "border-[#dce3e7] bg-white hover:border-teal-300"
              }`}
            >
              <span
                className={`rounded-xl p-3 ${role === "CONTRIBUTOR" ? "bg-white text-teal-700" : "bg-slate-50 text-slate-500"}`}
              >
                <Icon name="bulb" className="h-6 w-6" />
              </span>
              <span>
                <strong className="block text-sm font-semibold">I’m a Problem Contributor</strong>
                <span className="mt-1 block text-xs leading-5 text-slate-600">
                  Share real-world challenges, submit problems, and connect with developers who may
                  help explore potential solutions.
                </span>
              </span>
            </button>
          </div>
        </div>
        <Field label="Full name" required>
          <input
            className={`${input} mt-2`}
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            placeholder="Your full name"
            autoComplete="name"
          />
        </Field>
        <Field label="Email address" required>
          <input
            type="email"
            className={`${input} mt-2`}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
          />
        </Field>
        <Field label="Password" required hint="At least 8 characters.">
          <PasswordInput
            value={password}
            onChange={setPassword}
            autoComplete="new-password"
            placeholder="Create a password"
          />
        </Field>
        <Field label="Confirm password" required>
          <PasswordInput
            name="confirmPassword"
            value={confirmPassword}
            onChange={setConfirmPassword}
            autoComplete="new-password"
            placeholder="Repeat your password"
          />
        </Field>
        <ErrorMessage>{error}</ErrorMessage>
        <button type="submit" className={`${primary} mt-1 w-full`} disabled={loading}>
          {loading ? "Creating account…" : "Create account"}
          {!loading && <Icon name="arrow" />}
        </button>
      </form>
      <div className="mt-5 text-sm text-teal-800">
        <button className="min-h-11 cursor-pointer" onClick={() => navigate("/login")}>
          Already a member? Sign in
        </button>
      </div>
      <p className="mt-3 text-xs leading-5 text-slate-500">
        This is a frontend prototype: account details are stored only in this browser, not on a
        secure server.
      </p>
    </AuthShell>
  );
}
