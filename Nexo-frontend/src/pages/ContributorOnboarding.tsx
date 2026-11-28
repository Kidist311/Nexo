import { useState } from "react";
import { AuthShell } from "../components/WorkspaceLayout";
import { useAuth } from "../lib/auth";
import { contributorTypes } from "../lib/data";
import { useFeedback } from "../lib/feedback";
import { navigate } from "../lib/router";
import type { ContributorType } from "../lib/types";
import { ChipGroup, ErrorMessage, Field, Icon, input, primary, secondary } from "../lib/ui";

export function ContributorOnboarding() {
  const { user, updateProfile, completeOnboarding } = useAuth();
  const { notify } = useFeedback();
  const profile = user?.profile.contributor;
  const [step, setStep] = useState(1);
  const [type, setType] = useState<ContributorType | "">(profile?.contributorType || "");
  const [fullName, setFullName] = useState(profile?.fullName || user?.fullName || "");
  const [biography, setBiography] = useState(profile?.biography || "");
  const [areaOfInterest, setAreaOfInterest] = useState(profile?.areaOfInterest || "");
  const [organizationName, setOrganizationName] = useState(profile?.organizationName || "");
  const [organizationType, setOrganizationType] = useState(profile?.organizationType || "");
  const [industry, setIndustry] = useState(profile?.industry || "");
  const [website, setWebsite] = useState(profile?.website || "");
  const [organizationDescription, setOrganizationDescription] = useState(
    profile?.organizationDescription || "",
  );
  const [error, setError] = useState("");
  const isIndividual = type === "Individual";

  const finish = () => {
    if (isIndividual && !fullName.trim()) {
      setError("Enter your full name to continue.");
      return;
    }
    if (!isIndividual && !organizationName.trim()) {
      setError("Enter your organization name to continue.");
      return;
    }
    updateProfile({
      fullName: isIndividual ? fullName.trim() : organizationName.trim(),
      contributor: {
        contributorType: type,
        fullName: isIndividual ? fullName.trim() : "",
        biography: isIndividual ? biography.trim() : organizationDescription.trim(),
        areaOfInterest: isIndividual ? areaOfInterest.trim() : "",
        organizationName: isIndividual ? "" : organizationName.trim(),
        organizationType: isIndividual ? "" : type,
        industry: isIndividual ? "" : industry.trim(),
        website: website.trim(),
        organizationDescription: isIndividual ? "" : organizationDescription.trim(),
      },
    });
    completeOnboarding();
    notify("Contributor profile saved. Welcome to your workspace!");
    navigate("/contributor/dashboard");
  };

  const next = () => {
    setError("");
    if (step === 1 && !type) {
      setError("Select the type of contributor you are.");
      return;
    }
    if (step === 1) setStep(2);
    else finish();
  };

  return (
    <AuthShell
      eyebrow={`CONTRIBUTOR ONBOARDING · STEP ${step} OF 2`}
      title={step === 1 ? "How do you want to contribute?" : "Tell us about you"}
      subtitle="This shapes the profile developers see alongside your problems."
    >
      <div className="mb-6 flex gap-1.5" aria-label="Onboarding progress">
        {[1, 2].map((value) => (
          <span
            key={value}
            className={`h-1.5 flex-1 rounded-full ${value <= step ? "bg-[#238b8d]" : "bg-slate-200"}`}
          />
        ))}
      </div>
      <div className="space-y-4">
        {step === 1 && (
          <div>
            <span className="mb-3 block text-sm font-medium">
              Contributor type<span className="text-teal-700"> *</span>
            </span>
            <ChipGroup
              options={[...contributorTypes]}
              selected={type ? [type] : []}
              onToggle={(option) => {
                setType(option as ContributorType);
                setError("");
              }}
              columns="sm:grid-cols-1"
            />
          </div>
        )}
        {step === 2 && (
          <>
            {isIndividual ? (
              <>
                <Field label="Full name" required>
                  <input
                    className={`${input} mt-2`}
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    placeholder="Your full name"
                  />
                </Field>
                <Field label="Biography" hint="Optional. Share your background and interests.">
                  <textarea
                    rows={4}
                    className={`${input} mt-2`}
                    value={biography}
                    onChange={(event) => setBiography(event.target.value)}
                    placeholder="Tell us about yourself…"
                  />
                </Field>
                <Field
                  label="Area of interest"
                  hint="Optional. For example: healthcare, education."
                >
                  <input
                    className={`${input} mt-2`}
                    value={areaOfInterest}
                    onChange={(event) => setAreaOfInterest(event.target.value)}
                    placeholder="Healthcare, Education"
                  />
                </Field>
                <Field label="Website" hint="Optional.">
                  <input
                    type="url"
                    className={`${input} mt-2`}
                    value={website}
                    onChange={(event) => setWebsite(event.target.value)}
                    placeholder="https://…"
                  />
                </Field>
              </>
            ) : (
              <>
                <div className="rounded-lg bg-teal-50 p-4 text-sm leading-6 text-teal-900">
                  Organization fields are shown because you selected {type || "an organization"}.
                </div>
                <Field label="Organization name" required>
                  <input
                    className={`${input} mt-2`}
                    value={organizationName}
                    onChange={(event) => setOrganizationName(event.target.value)}
                    placeholder="Organization name"
                  />
                </Field>
                <Field
                  label="Organization type"
                  hint="Optional. Pre-filled from the previous step."
                >
                  <input
                    className={`${input} mt-2`}
                    value={organizationType || type}
                    onChange={(event) => setOrganizationType(event.target.value)}
                  />
                </Field>
                <Field label="Industry or domain" hint="Optional.">
                  <input
                    className={`${input} mt-2`}
                    value={industry}
                    onChange={(event) => setIndustry(event.target.value)}
                    placeholder="Public health, agriculture, education…"
                  />
                </Field>
                <Field label="Website" hint="Optional.">
                  <input
                    type="url"
                    className={`${input} mt-2`}
                    value={website}
                    onChange={(event) => setWebsite(event.target.value)}
                    placeholder="https://…"
                  />
                </Field>
                <Field label="Short organization description" hint="Optional.">
                  <textarea
                    rows={4}
                    className={`${input} mt-2`}
                    value={organizationDescription}
                    onChange={(event) => setOrganizationDescription(event.target.value)}
                    placeholder="What does your organization work on?"
                  />
                </Field>
              </>
            )}
          </>
        )}
        <ErrorMessage>{error}</ErrorMessage>
        <div className="flex flex-wrap justify-between gap-3 border-t border-slate-100 pt-5">
          {step > 1 ? (
            <button type="button" className={secondary} onClick={() => setStep(1)}>
              Back
            </button>
          ) : (
            <span />
          )}
          <button type="button" className={primary} onClick={next}>
            {step === 2 ? "Go to dashboard" : "Continue"}
            <Icon name="arrow" />
          </button>
        </div>
      </div>
    </AuthShell>
  );
}
