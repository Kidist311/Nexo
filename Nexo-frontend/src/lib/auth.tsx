import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { seedContributorSubmissions } from "./data";
import type {
  ContributorProfile,
  DeveloperProfile,
  MockUser,
  Role,
  Submission,
  SubmissionStatus,
} from "./types";
import { ROLE_LABEL } from "./types";

const USERS_KEY = "nexo.auth.users";
const SESSION_KEY = "nexo.auth.session";
const REMEMBER_KEY = "nexo.auth.rememberedEmail";

export function emptyDeveloperProfile(): DeveloperProfile {
  return {
    fullName: "",
    photoUrl: "",
    biography: "",
    skills: [],
    technologies: [],
    experienceLevel: "",
    interests: [],
    goals: [],
    github: "",
    linkedin: "",
    website: "",
  };
}

export function emptyContributorProfile(): ContributorProfile {
  return {
    contributorType: "",
    fullName: "",
    biography: "",
    areaOfInterest: "",
    organizationName: "",
    organizationType: "",
    industry: "",
    website: "",
    organizationDescription: "",
  };
}

function seedUsers(): MockUser[] {
  return [
    {
      id: "demo-developer",
      fullName: "Alex Morgan",
      email: "developer@nexo.test",
      password: "Developer123!",
      role: "DEVELOPER",
      profile: {
        developer: {
          ...emptyDeveloperProfile(),
          fullName: "Alex Morgan",
          biography:
            "Full-stack developer who enjoys turning real community challenges into useful, accessible software.",
          skills: ["React", "TypeScript", "Node.js"],
          technologies: ["React", "PostgreSQL", "Tailwind CSS"],
          experienceLevel: "Intermediate",
          interests: ["Healthcare", "Education", "Technology"],
          goals: ["Build Portfolio Projects", "Find Collaborators", "Explore Real-World Problems"],
          github: "https://github.com/alexmorgan",
          linkedin: "https://linkedin.com/in/alexmorgan",
          website: "",
        },
        contributor: emptyContributorProfile(),
      },
      onboardingCompleted: true,
      createdAt: "2026-08-12T09:00:00.000Z",
      submissions: [],
    },
    {
      id: "demo-contributor",
      fullName: "Sarah Johnson",
      email: "contributor@nexo.test",
      password: "Contributor123!",
      role: "CONTRIBUTOR",
      profile: {
        developer: emptyDeveloperProfile(),
        contributor: {
          ...emptyContributorProfile(),
          contributorType: "Individual",
          fullName: "Sarah Johnson",
          biography:
            "Community researcher and problem contributor interested in health, education, and sustainable local systems.",
          areaOfInterest: "Healthcare, Education",
          website: "https://sarahjohnson.org",
        },
      },
      onboardingCompleted: true,
      createdAt: "2026-08-14T09:00:00.000Z",
      submissions: seedContributorSubmissions.map((submission) => ({ ...submission })),
    },
    {
      id: "demo-admin",
      fullName: "NEXO Administrator",
      email: "admin@nexo.test",
      password: "Admin123!",
      role: "ADMIN",
      profile: {
        developer: emptyDeveloperProfile(),
        contributor: emptyContributorProfile(),
      },
      onboardingCompleted: true,
      createdAt: "2026-08-01T09:00:00.000Z",
      submissions: [],
    },
  ];
}

function readUsers(): MockUser[] {
  const seeds = seedUsers();
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (!raw) return seeds;
    const parsed = JSON.parse(raw) as MockUser[];
    if (!Array.isArray(parsed)) return seeds;
    const emails = new Set(parsed.map((user) => user.email.toLowerCase()));
    return [...parsed, ...seeds.filter((user) => !emails.has(user.email.toLowerCase()))];
  } catch {
    return seeds;
  }
}

function readSessionId(): string | null {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as string) : null;
  } catch {
    return null;
  }
}

function readRememberedEmail(): string {
  try {
    return window.localStorage.getItem(REMEMBER_KEY) || "";
  } catch {
    return "";
  }
}

export type AuthResult = { ok: true; user: MockUser } | { ok: false; error: string };

interface AuthContextValue {
  user: MockUser | null;
  users: MockUser[];
  signIn: (email: string, password: string, intendedRole: Role) => AuthResult;
  signUp: (input: {
    fullName: string;
    email: string;
    password: string;
    role: Exclude<Role, "ADMIN">;
  }) => AuthResult;
  signOut: () => void;
  updateProfile: (patch: {
    fullName?: string;
    developer?: Partial<DeveloperProfile>;
    contributor?: Partial<ContributorProfile>;
  }) => void;
  completeOnboarding: () => void;
  addSubmission: (input: {
    title: string;
    description: string;
    category: string;
    domain?: string;
    stakeholders?: string;
  }) => Submission;
  updateSubmission: (
    id: number,
    patch: Partial<Pick<Submission, "title" | "description" | "category" | "status" | "feedback">>,
  ) => void;
  resetPassword: (email: string, password: string) => boolean;
  userExists: (email: string) => boolean;
  rememberEmail: (email: string, remember: boolean) => void;
  rememberedEmail: string;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<MockUser[]>(readUsers);
  const [sessionId, setSessionId] = useState<string | null>(readSessionId);
  const [rememberedEmail, setRememberedEmail] = useState<string>(readRememberedEmail);

  useEffect(() => {
    try {
      window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
    } catch {
      // Browser storage is unavailable; the session remains in memory.
    }
  }, [users]);

  useEffect(() => {
    try {
      if (sessionId) window.localStorage.setItem(SESSION_KEY, JSON.stringify(sessionId));
      else window.localStorage.removeItem(SESSION_KEY);
    } catch {
      // Browser storage is unavailable; the session remains in memory.
    }
  }, [sessionId]);

  const user = useMemo(
    () => users.find((candidate) => candidate.id === sessionId) || null,
    [users, sessionId],
  );

  const signIn = useCallback(
    (email: string, password: string, intendedRole: Role): AuthResult => {
      const normalized = email.trim().toLowerCase();
      const found = users.find((candidate) => candidate.email.toLowerCase() === normalized);
      if (!found) return { ok: false, error: "No account was found for this email address." };
      if (found.password !== password) {
        return { ok: false, error: "That password is incorrect. Please try again." };
      }
      if (found.role !== intendedRole) {
        return {
          ok: false,
          error: `This account belongs to the ${ROLE_LABEL[found.role]} role. Please switch to ${ROLE_LABEL[found.role]} and sign in again.`,
        };
      }
      setSessionId(found.id);
      return { ok: true, user: found };
    },
    [users],
  );

  const signUp = useCallback<AuthContextValue["signUp"]>(
    ({ fullName, email, password, role }) => {
      const normalized = email.trim().toLowerCase();
      if (users.some((candidate) => candidate.email.toLowerCase() === normalized)) {
        return { ok: false, error: "An account with this email already exists. Try signing in." };
      }
      const created: MockUser = {
        id: `user-${Date.now()}`,
        fullName: fullName.trim(),
        email: normalized,
        password,
        role,
        profile: {
          developer: { ...emptyDeveloperProfile(), fullName: fullName.trim() },
          contributor: { ...emptyContributorProfile(), fullName: fullName.trim() },
        },
        onboardingCompleted: false,
        createdAt: new Date().toISOString(),
        submissions: [],
      };
      setUsers((current) => [...current, created]);
      setSessionId(created.id);
      return { ok: true, user: created };
    },
    [users],
  );

  const signOut = useCallback(() => setSessionId(null), []);

  const updateProfile = useCallback<AuthContextValue["updateProfile"]>(
    (patch) => {
      setUsers((current) =>
        current.map((candidate) => {
          if (candidate.id !== sessionId) return candidate;
          return {
            ...candidate,
            fullName: patch.fullName || candidate.fullName,
            profile: {
              developer: {
                ...candidate.profile.developer,
                ...(patch.developer || {}),
              },
              contributor: {
                ...candidate.profile.contributor,
                ...(patch.contributor || {}),
              },
            },
          };
        }),
      );
    },
    [sessionId],
  );

  const completeOnboarding = useCallback(() => {
    setUsers((current) =>
      current.map((candidate) =>
        candidate.id === sessionId ? { ...candidate, onboardingCompleted: true } : candidate,
      ),
    );
  }, [sessionId]);

  const addSubmission = useCallback<AuthContextValue["addSubmission"]>(
    (input) => {
      const submission: Submission = {
        id: Date.now(),
        title: input.title,
        description: input.description,
        category: input.category,
        domain: input.domain,
        stakeholders: input.stakeholders,
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
        }),
        status: "Pending Review",
        feedback: "",
      };
      setUsers((current) =>
        current.map((candidate) =>
          candidate.id === sessionId
            ? { ...candidate, submissions: [submission, ...candidate.submissions] }
            : candidate,
        ),
      );
      return submission;
    },
    [sessionId],
  );

  const updateSubmission = useCallback<AuthContextValue["updateSubmission"]>((id, patch) => {
    setUsers((current) =>
      current.map((candidate) => ({
        ...candidate,
        submissions: candidate.submissions.map((submission) =>
          submission.id === id ? { ...submission, ...patch } : submission,
        ),
      })),
    );
  }, []);

  const resetPassword = useCallback(
    (email: string, password: string) => {
      const normalized = email.trim().toLowerCase();
      const found = users.some((candidate) => candidate.email.toLowerCase() === normalized);
      if (!found) return false;
      setUsers((current) =>
        current.map((candidate) =>
          candidate.email.toLowerCase() === normalized ? { ...candidate, password } : candidate,
        ),
      );
      return true;
    },
    [users],
  );

  const userExists = useCallback(
    (email: string) =>
      users.some((candidate) => candidate.email.toLowerCase() === email.trim().toLowerCase()),
    [users],
  );

  const rememberEmail = useCallback((email: string, remember: boolean) => {
    setRememberedEmail(remember ? email : "");
    try {
      if (remember) window.localStorage.setItem(REMEMBER_KEY, email);
      else window.localStorage.removeItem(REMEMBER_KEY);
    } catch {
      // Browser storage is unavailable; the value remains in memory.
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      users,
      signIn,
      signUp,
      signOut,
      updateProfile,
      completeOnboarding,
      addSubmission,
      updateSubmission,
      resetPassword,
      userExists,
      rememberEmail,
      rememberedEmail,
    }),
    [
      user,
      users,
      signIn,
      signUp,
      signOut,
      updateProfile,
      completeOnboarding,
      addSubmission,
      updateSubmission,
      resetPassword,
      userExists,
      rememberEmail,
      rememberedEmail,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}

export function statusCounts(submissions: Submission[]) {
  const statuses: SubmissionStatus[] = [
    "Draft",
    "Pending Review",
    "Approved",
    "Rejected",
    "Changes Requested",
  ];
  return statuses.map((status) => ({
    status,
    count: submissions.filter((submission) => submission.status === status).length,
  }));
}
