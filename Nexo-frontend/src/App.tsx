import type { ReactNode } from "react";
import { AuthProvider, useAuth } from "./lib/auth";
import { FeedbackProvider } from "./lib/feedback";
import { PreviewProvider } from "./lib/preview";
import { Redirect, matchPath, routeTo, useRoute } from "./lib/router";
import { dashboardByRole } from "./lib/data";
import type { Role } from "./lib/types";
import { PublicLayout, WorkspaceLayout } from "./components/WorkspaceLayout";
import { Landing } from "./pages/Landing";
import { SignIn } from "./pages/SignIn";
import { SignUp } from "./pages/SignUp";
import { ForgotPassword, ResetPassword } from "./pages/ForgotPassword";
import { DeveloperOnboarding } from "./pages/DeveloperOnboarding";
import { ContributorOnboarding } from "./pages/ContributorOnboarding";
import {
  CollectionPage,
  DeveloperDashboard,
  DeveloperProfilePage,
  DeveloperProfileView,
  DeveloperSettingsPage,
  DetailPage,
  DevelopersPage,
  TeamsPage,
} from "./pages/developer";
import {
  ContributorDashboard,
  ContributorProfilePage,
  ContributorSettingsPage,
  DeveloperInterestPage,
  SubmissionDetailPage,
  SubmissionsPage,
} from "./pages/contributor";
import {
  CreateProjectPage,
  NotificationsPage,
  SubmissionCompletePage,
  SubmitProblemPage,
  UnauthorizedPage,
} from "./pages/shared";
import {
  AdminCategoriesPage,
  AdminOverview,
  AdminPlaceholderPage,
  AdminSettingsPage,
  AdminSubmissionsPage,
  AdminUsersPage,
} from "./pages/admin";

function Protected({ role, children }: { role: Role; children: ReactNode }) {
  const { user } = useAuth();
  const route = useRoute();
  if (!user) return <Redirect to={routeTo("/login", { next: route.path })} />;
  if (user.role !== role) return <Redirect to="/unauthorized" />;
  if (!user.onboardingCompleted) {
    const onboarding =
      user.role === "DEVELOPER"
        ? "/onboarding/developer"
        : user.role === "CONTRIBUTOR"
          ? "/onboarding/contributor"
          : null;
    if (onboarding && route.path !== onboarding) return <Redirect to={onboarding} />;
  }
  return <WorkspaceLayout>{children}</WorkspaceLayout>;
}

function OnboardingRoute({ role }: { role: "DEVELOPER" | "CONTRIBUTOR" }) {
  const { user } = useAuth();
  const route = useRoute();
  if (!user) return <Redirect to={routeTo("/login", { next: route.path })} />;
  if (user.role !== role) return <Redirect to="/unauthorized" />;
  if (user.onboardingCompleted) return <Redirect to={dashboardByRole[user.role]} />;
  return (
    <PublicLayout>
      {role === "DEVELOPER" ? <DeveloperOnboarding /> : <ContributorOnboarding />}
    </PublicLayout>
  );
}

function DeveloperRoutes({ path }: { path: string }) {
  if (path === "/developer/dashboard")
    return (
      <Protected role="DEVELOPER">
        <DeveloperDashboard />
      </Protected>
    );
  if (path === "/developer/submit-problem")
    return (
      <Protected role="DEVELOPER">
        <SubmitProblemPage base="/developer" />
      </Protected>
    );
  if (path === "/developer/create-project")
    return (
      <Protected role="DEVELOPER">
        <CreateProjectPage />
      </Protected>
    );
  if (path === "/developer/submission-complete")
    return (
      <Protected role="DEVELOPER">
        <SubmissionCompletePage base="/developer" />
      </Protected>
    );
  if (path === "/developer/problems")
    return (
      <Protected role="DEVELOPER">
        <CollectionPage kind="problems" />
      </Protected>
    );
  if (path === "/developer/projects")
    return (
      <Protected role="DEVELOPER">
        <CollectionPage kind="projects" />
      </Protected>
    );
  if (path === "/developer/challenges")
    return (
      <Protected role="DEVELOPER">
        <CollectionPage kind="challenges" />
      </Protected>
    );
  if (path === "/developer/saved")
    return (
      <Protected role="DEVELOPER">
        <CollectionPage kind="saved" />
      </Protected>
    );
  if (path === "/developer/developers")
    return (
      <Protected role="DEVELOPER">
        <DevelopersPage />
      </Protected>
    );
  if (path === "/developer/teams")
    return (
      <Protected role="DEVELOPER">
        <TeamsPage />
      </Protected>
    );
  if (path === "/developer/notifications")
    return (
      <Protected role="DEVELOPER">
        <NotificationsPage role="DEVELOPER" />
      </Protected>
    );
  if (path === "/developer/profile")
    return (
      <Protected role="DEVELOPER">
        <DeveloperProfilePage />
      </Protected>
    );
  if (path === "/developer/settings")
    return (
      <Protected role="DEVELOPER">
        <DeveloperSettingsPage />
      </Protected>
    );

  const problem = matchPath("/developer/problems/:id", path);
  if (problem)
    return (
      <Protected role="DEVELOPER">
        <DetailPage kind="problems" id={problem.id} />
      </Protected>
    );
  const project = matchPath("/developer/projects/:id", path);
  if (project)
    return (
      <Protected role="DEVELOPER">
        <DetailPage kind="projects" id={project.id} />
      </Protected>
    );
  const challenge = matchPath("/developer/challenges/:id", path);
  if (challenge)
    return (
      <Protected role="DEVELOPER">
        <DetailPage kind="challenges" id={challenge.id} />
      </Protected>
    );
  const developer = matchPath("/developer/developers/:name", path);
  if (developer)
    return (
      <Protected role="DEVELOPER">
        <DeveloperProfileView name={developer.name} />
      </Protected>
    );
  return <Redirect to="/unauthorized" />;
}

function ContributorRoutes({ path }: { path: string }) {
  if (path === "/contributor/dashboard")
    return (
      <Protected role="CONTRIBUTOR">
        <ContributorDashboard />
      </Protected>
    );
  if (path === "/contributor/submit-problem")
    return (
      <Protected role="CONTRIBUTOR">
        <SubmitProblemPage base="/contributor" />
      </Protected>
    );
  if (path === "/contributor/submission-complete")
    return (
      <Protected role="CONTRIBUTOR">
        <SubmissionCompletePage base="/contributor" />
      </Protected>
    );
  if (path === "/contributor/submissions")
    return (
      <Protected role="CONTRIBUTOR">
        <SubmissionsPage />
      </Protected>
    );
  if (path === "/contributor/developer-interest")
    return (
      <Protected role="CONTRIBUTOR">
        <DeveloperInterestPage />
      </Protected>
    );
  if (path === "/contributor/notifications")
    return (
      <Protected role="CONTRIBUTOR">
        <NotificationsPage role="CONTRIBUTOR" />
      </Protected>
    );
  if (path === "/contributor/profile")
    return (
      <Protected role="CONTRIBUTOR">
        <ContributorProfilePage />
      </Protected>
    );
  if (path === "/contributor/settings")
    return (
      <Protected role="CONTRIBUTOR">
        <ContributorSettingsPage />
      </Protected>
    );
  const detail = matchPath("/contributor/submissions/:id", path);
  if (detail)
    return (
      <Protected role="CONTRIBUTOR">
        <SubmissionDetailPage id={detail.id} />
      </Protected>
    );
  return <Redirect to="/unauthorized" />;
}

function AdminRoutes({ path }: { path: string }) {
  const pages: Record<string, ReactNode> = {
    "/admin/overview": <AdminOverview />,
    "/admin/users": <AdminUsersPage />,
    "/admin/submissions": <AdminSubmissionsPage />,
    "/admin/projects": <AdminPlaceholderPage title="Projects" />,
    "/admin/challenges": <AdminPlaceholderPage title="Challenges" />,
    "/admin/reports": <AdminPlaceholderPage title="Reports" />,
    "/admin/categories": <AdminCategoriesPage />,
    "/admin/activity": <AdminPlaceholderPage title="Activity Logs" />,
    "/admin/settings": <AdminSettingsPage />,
  };
  if (!(path in pages)) return <Redirect to="/unauthorized" />;
  return <Protected role="ADMIN">{pages[path]}</Protected>;
}

function RouterView() {
  const { path } = useRoute();
  const { user } = useAuth();

  if (path === "/")
    return (
      <PublicLayout>
        <Landing />
      </PublicLayout>
    );
  if (path === "/login")
    return user ? (
      <Redirect to={dashboardByRole[user.role]} />
    ) : (
      <PublicLayout>
        <SignIn />
      </PublicLayout>
    );
  if (path === "/signup")
    return user ? (
      <Redirect to={dashboardByRole[user.role]} />
    ) : (
      <PublicLayout>
        <SignUp />
      </PublicLayout>
    );
  if (path === "/forgot-password")
    return (
      <PublicLayout>
        <ForgotPassword />
      </PublicLayout>
    );
  if (path === "/reset-password")
    return (
      <PublicLayout>
        <ResetPassword />
      </PublicLayout>
    );
  if (path === "/onboarding/developer") return <OnboardingRoute role="DEVELOPER" />;
  if (path === "/onboarding/contributor") return <OnboardingRoute role="CONTRIBUTOR" />;
  if (path === "/unauthorized")
    return user ? (
      <WorkspaceLayout>
        <UnauthorizedPage />
      </WorkspaceLayout>
    ) : (
      <PublicLayout>
        <UnauthorizedPage />
      </PublicLayout>
    );
  if (path.startsWith("/developer/")) return <DeveloperRoutes path={path} />;
  if (path.startsWith("/contributor/")) return <ContributorRoutes path={path} />;
  if (path.startsWith("/admin/")) return <AdminRoutes path={path} />;
  return <Redirect to={user ? dashboardByRole[user.role] : "/"} />;
}

export default function App() {
  return (
    <FeedbackProvider>
      <AuthProvider>
        <PreviewProvider>
          <RouterView />
        </PreviewProvider>
      </AuthProvider>
    </FeedbackProvider>
  );
}
