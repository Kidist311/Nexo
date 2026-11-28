import { useState } from "react";
import { AuthShell } from "../components/WorkspaceLayout";
import { useAuth } from "../lib/auth";
import { developmentGoals, interestOptions } from "../lib/data";
import { useFeedback } from "../lib/feedback";
import { navigate } from "../lib/router";
import type { ExperienceLevel } from "../lib/types";
import { ChipGroup, ErrorMessage, Field, Icon, input, primary, secondary } from "../lib/ui";

const stepTitles = [
  "Tell us about yourself",
  "Your technical toolkit",
  "What matters to you?",
  "What brings you here?",
  "Your work, your story",
];

const splitList = (value: string) =>
  value
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);

export function DeveloperOnboarding() {
  const { user, updateProfile, completeOnboarding } = useAuth();
  const { notify } = useFeedback();
  const profile = user?.profile.developer;
  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState(profile?.fullName || user?.fullName || "");
  const [photoUrl, setPhotoUrl] = useState(profile?.photoUrl || "");
  const [biography, setBiography] = useState(profile?.biography || "");
  const [skills, setSkills] = useState((profile?.skills || []).join(", "));
  const [technologies, setTechnologies] = useState((profile?.technologies || []).join(", "));
  const [experience, setExperience] = useState<ExperienceLevel | "">(
    profile?.experienceLevel || "",
  );
  const [interests, setInterests] = useState<string[]>(profile?.interests || []);
  const [goals, setGoals] = useState<string[]>(profile?.goals || []);
  const [github, setGithub] = useState(profile?.github || "");
  const [linkedin, setLinkedin] = useState(profile?.linkedin || "");
  const [website, setWebsite] = useState(profile?.website || "");
  const [error, setError] = useState("");

  const toggle = (list: string[], setter: (next: string[]) => void, option: string) => {
    setter(list.includes(option) ? list.filter((item) => item !== option) : [...list, option]);
  };

  const finish = () => {
    updateProfile({
      fullName: fullName.trim(),
      developer: {
        fullName: fullName.trim(),
        photoUrl: photoUrl.trim(),
        biography: biography.trim(),
        skills: splitList(skills),
        technologies: splitList(technologies),
        experienceLevel: experience,
        interests,
        goals,
        github: github.trim(),
        linkedin: linkedin.trim(),
        website: website.trim(),
      },
    });
    completeOnboarding();
    notify("Developer profile saved. Welcome to your workspace!");
    navigate("/developer/dashboard");
  };

  const next = () => {
    setError("");
    if (step === 1 && !fullName.trim()) {
      setError("Your name is required to continue.");
      return;
    }
    if (step < 5) setStep(step + 1);
    else finish();
  };

  return (
    <AuthShell
      eyebrow={`DEVELOPER ONBOARDING · STEP ${step} OF 5`}
      title={stepTitles[step - 1]}
      subtitle="Help us make discovery a little more personal. You can edit everything later."
    >
      <div className="mb-6 flex gap-1.5" aria-label="Onboarding progress">
        {stepTitles.map((title, index) => (
          <span
            key={title}
            className={`h-1.5 flex-1 rounded-full ${index < step ? "bg-[#238b8d]" : "bg-slate-200"}`}
          />
        ))}
      </div>
      <div className="space-y-4">
        {step === 1 && (
          <>
            <Field label="Full name" required>
              <input
                className={`${input} mt-2`}
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Your full name"
              />
            </Field>
            <Field label="Profile picture URL" hint="Optional. Leave blank to use your initials.">
              <input
                type="url"
                className={`${input} mt-2`}
                value={photoUrl}
                onChange={(event) => setPhotoUrl(event.target.value)}
                placeholder="https://…"
              />
            </Field>
            <Field label="Short biography" hint="Optional. What kind of problems interest you?">
              <textarea
                rows={4}
                className={`${input} mt-2`}
                value={biography}
                onChange={(event) => setBiography(event.target.value)}
                placeholder="Tell us a little about yourself…"
              />
            </Field>
          </>
        )}
        {step === 2 && (
          <>
            <Field label="Technical skills" hint="Optional. Separate multiple skills with commas.">
              <input
                className={`${input} mt-2`}
                value={skills}
                onChange={(event) => setSkills(event.target.value)}
                placeholder="React, Node.js, Python"
              />
            </Field>
            <Field label="Preferred technologies" hint="Optional. Separate with commas.">
              <input
                className={`${input} mt-2`}
                value={technologies}
                onChange={(event) => setTechnologies(event.target.value)}
                placeholder="TypeScript, PostgreSQL, AWS"
              />
            </Field>
            <div>
              <span className="mb-2 block text-sm font-medium">Experience level</span>
              <div className="grid gap-2 sm:grid-cols-3">
                {(["Beginner", "Intermediate", "Experienced"] as ExperienceLevel[]).map((level) => (
                  <button
                    key={level}
                    type="button"
                    aria-pressed={experience === level}
                    onClick={() => setExperience(level)}
                    className={`min-h-11 rounded-lg border px-3 py-2 text-sm cursor-pointer ${
                      experience === level
                        ? "border-teal-500 bg-[#e8f4f2] font-semibold text-teal-900"
                        : "border-[#dce3e7] text-slate-600 hover:border-teal-300"
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
        {step === 3 && (
          <div>
            <span className="mb-3 block text-sm font-medium">Areas of interest</span>
            <p className="mb-4 text-xs text-slate-600">
              Optional. Pick the domains you would like to see more of.
            </p>
            <ChipGroup
              options={interestOptions}
              selected={interests}
              onToggle={(option) => toggle(interests, setInterests, option)}
            />
          </div>
        )}
        {step === 4 && (
          <div>
            <span className="mb-3 block text-sm font-medium">Development goals</span>
            <p className="mb-4 text-xs text-slate-600">Optional. Select as many as you like.</p>
            <ChipGroup
              options={developmentGoals}
              selected={goals}
              onToggle={(option) => toggle(goals, setGoals, option)}
            />
          </div>
        )}
        {step === 5 && (
          <>
            <Field label="GitHub URL">
              <input
                type="url"
                className={`${input} mt-2`}
                value={github}
                onChange={(event) => setGithub(event.target.value)}
                placeholder="https://github.com/username"
              />
            </Field>
            <Field label="LinkedIn URL">
              <input
                type="url"
                className={`${input} mt-2`}
                value={linkedin}
                onChange={(event) => setLinkedin(event.target.value)}
                placeholder="https://linkedin.com/in/username"
              />
            </Field>
            <Field label="Personal website">
              <input
                type="url"
                className={`${input} mt-2`}
                value={website}
                onChange={(event) => setWebsite(event.target.value)}
                placeholder="https://your-site.com"
              />
            </Field>
            <p className="text-xs leading-5 text-slate-600">
              All portfolio links are optional — you can skip them.
            </p>
          </>
        )}
        <ErrorMessage>{error}</ErrorMessage>
        <div className="flex flex-wrap justify-between gap-3 border-t border-slate-100 pt-5">
          {step > 1 ? (
            <button type="button" className={secondary} onClick={() => setStep(step - 1)}>
              Back
            </button>
          ) : (
            <span />
          )}
          <div className="flex flex-wrap gap-3">
            {step > 1 && (
              <button type="button" className={secondary} onClick={next}>
                Skip for now
              </button>
            )}
            <button type="button" className={primary} onClick={next}>
              {step === 5 ? "Go to dashboard" : "Continue"}
              <Icon name="arrow" />
            </button>
          </div>
        </div>
      </div>
    </AuthShell>
  );
}
