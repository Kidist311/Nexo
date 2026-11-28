import { useState, type FormEvent } from "react";
import { AuthShell } from "../components/WorkspaceLayout";
import { useAuth } from "../lib/auth";
import { useFeedback } from "../lib/feedback";
import { navigate, useRoute, routeTo } from "../lib/router";
import { ErrorMessage, Field, Icon, SuccessMessage, input, primary, secondary } from "../lib/ui";

export function ForgotPassword() {
  const { userExists } = useAuth();
  const { notify } = useFeedback();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      if (!userExists(email)) {
        setError("No mock account was found for that email address.");
        return;
      }
      setSent(true);
      notify("Demo reset link is ready below.");
    }, 500);
  };

  return (
    <AuthShell
      eyebrow="ACCOUNT RECOVERY"
      title="Forgot your password?"
      subtitle="Enter the email linked to your NEXO account to continue in this demo."
    >
      {sent ? (
        <div className="space-y-4">
          <SuccessMessage>
            We found a mock account for <strong>{email}</strong>. In a production app, a reset link
            would be emailed to you. Use the demo reset step below to choose a new password.
          </SuccessMessage>
          <button
            className={`${primary} w-full`}
            onClick={() => navigate(routeTo("/reset-password", { email }))}
          >
            Continue to password reset
            <Icon name="arrow" />
          </button>
          <button className={`${secondary} w-full`} onClick={() => navigate("/login")}>
            Back to sign in
          </button>
        </div>
      ) : (
        <form className="space-y-4" onSubmit={submit} noValidate>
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
          <ErrorMessage>{error}</ErrorMessage>
          <button className={`${primary} w-full`} disabled={loading}>
            {loading ? "Checking…" : "Continue"}
            {!loading && <Icon name="arrow" />}
          </button>
          <button className={`${secondary} w-full`} onClick={() => navigate("/login")}>
            Back to sign in
          </button>
        </form>
      )}
    </AuthShell>
  );
}

export function ResetPassword() {
  const route = useRoute();
  const { resetPassword } = useAuth();
  const { notify } = useFeedback();
  const [email, setEmail] = useState(route.query.get("email") || "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      return setError("Enter a valid email address.");
    if (password.length < 8) return setError("Password must be at least 8 characters long.");
    if (password !== confirmPassword) return setError("Passwords do not match.");
    if (!resetPassword(email, password))
      return setError("No mock account was found for that email.");
    notify("Password updated in this browser. Sign in with your new password.");
    navigate("/login");
  };

  return (
    <AuthShell
      eyebrow="ACCOUNT RECOVERY"
      title="Choose a new password."
      subtitle="This updates the demo account stored in this browser only."
    >
      <form className="space-y-4" onSubmit={submit} noValidate>
        <Field label="Email address" required>
          <input
            type="email"
            className={`${input} mt-2`}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </Field>
        <Field label="New password" required hint="At least 8 characters.">
          <input
            type="password"
            className={`${input} mt-2`}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </Field>
        <Field label="Confirm new password" required>
          <input
            type="password"
            className={`${input} mt-2`}
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
          />
        </Field>
        <ErrorMessage>{error}</ErrorMessage>
        <button className={`${primary} w-full`}>
          Update password
          <Icon name="arrow" />
        </button>
      </form>
    </AuthShell>
  );
}
