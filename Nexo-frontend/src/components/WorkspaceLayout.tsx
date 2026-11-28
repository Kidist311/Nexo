import { useState, type ReactNode } from "react";
import { useAuth } from "../lib/auth";
import { navigationByRole, problems } from "../lib/data";
import { usePreview } from "../lib/preview";
import { navigate, useRoute } from "../lib/router";
import { ROLE_LABEL } from "../lib/types";
import { Avatar, Icon, Logo, Modal, PageFooter, primary, secondary } from "../lib/ui";

export function WorkspaceLayout({ children }: { children: ReactNode }) {
  const { user, signOut } = useAuth();
  const { notificationsRead } = usePreview();
  const route = useRoute();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const role = user?.role || "DEVELOPER";
  const nav = navigationByRole[role];
  const name = user?.fullName || "NEXO user";
  const notificationsPath =
    role === "CONTRIBUTOR"
      ? "/contributor/notifications"
      : role === "ADMIN"
        ? "/admin/overview"
        : "/developer/notifications";
  const searchTarget =
    role === "CONTRIBUTOR"
      ? "/contributor/submissions"
      : role === "ADMIN"
        ? "/admin/users"
        : "/developer/problems";

  const go = (path: string) => {
    setMobileOpen(false);
    setMenuOpen(false);
    setSearch("");
    navigate(path);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f7f9fa] font-sans text-[#1d2935]">
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-slate-900/30 lg:hidden cursor-pointer"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-[#e5eaee] bg-white transition-all ${collapsed ? "lg:w-[86px]" : "lg:w-[250px]"} ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"} w-[250px]`}
      >
        <button
          type="button"
          aria-label="Nexo home"
          onClick={() => go(nav[0].path)}
          className="flex h-[88px] items-center px-7 cursor-pointer"
        >
          {collapsed ? <span className="text-3xl font-bold text-teal-700">n.</span> : <Logo />}
        </button>
        <div className="px-4">
          <p
            className={`mb-3 px-3 text-xs font-medium tracking-[1.5px] text-slate-500 ${collapsed ? "lg:hidden" : ""}`}
          >
            {role === "ADMIN"
              ? "ADMINISTRATION"
              : role === "CONTRIBUTOR"
                ? "CONTRIBUTOR WORKSPACE"
                : "WORKSPACE"}
          </p>
          <nav className="space-y-1">
            {nav.map((item) => {
              const active =
                route.path === item.path ||
                (item.path !== nav[0].path && route.path.startsWith(`${item.path}/`));
              return (
                <button
                  key={item.path}
                  type="button"
                  aria-label={item.label}
                  aria-current={active ? "page" : undefined}
                  onClick={() => go(item.path)}
                  className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-3 text-sm transition cursor-pointer ${active ? "bg-[#e8f4f2] font-semibold text-[#187b7b]" : "text-slate-600 hover:bg-slate-50"}`}
                >
                  <Icon name={item.icon} />
                  <span className={collapsed ? "lg:hidden" : ""}>{item.label}</span>
                  {item.label === "Notifications" && !notificationsRead && !collapsed && (
                    <span className="ml-auto rounded bg-teal-100 px-1.5 text-xs text-teal-800">
                      5
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
        <div className="mt-auto px-4 pb-4">
          {!collapsed && (
            <div className="mb-5 rounded-xl border border-[#dcebe6] bg-[#f5faf8] p-4">
              <span className="flex items-center gap-2 text-sm font-semibold text-teal-800">
                <Icon name="spark" />
                {role === "CONTRIBUTOR" ? "A problem worth sharing?" : "A problem worth solving?"}
              </span>
              <p className="my-2 text-xs leading-5 text-slate-600">
                {role === "CONTRIBUTOR"
                  ? "Your perspective could help developers explore meaningful solutions."
                  : "Your perspective could inspire the next meaningful project."}
              </p>
              <button
                type="button"
                onClick={() =>
                  go(
                    role === "CONTRIBUTOR"
                      ? "/contributor/submit-problem"
                      : "/developer/submit-problem",
                  )
                }
                className="flex min-h-11 items-center gap-2 text-sm font-semibold text-teal-800 cursor-pointer"
              >
                Submit a problem
                <Icon name="arrow" className="h-4 w-4" />
              </button>
            </div>
          )}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="flex w-full items-center gap-3 border-t border-slate-100 pt-4 cursor-pointer"
          >
            <Avatar name={name} src={user?.profile.developer.photoUrl || undefined} />
            <span className={`text-left ${collapsed ? "hidden" : ""}`}>
              <strong className="block truncate text-sm font-semibold">{name}</strong>
              <span className="text-xs text-slate-600">{ROLE_LABEL[role]}</span>
            </span>
            {!collapsed && <Icon name="down" className="ml-auto h-4 w-4 text-slate-500" />}
          </button>
        </div>
      </aside>
      <div className={collapsed ? "lg:ml-[86px]" : "lg:ml-[250px]"}>
        <header className="flex h-[77px] items-center justify-between gap-4 border-b border-[#e5eaee] bg-white px-5 lg:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-4">
            <button
              type="button"
              aria-label="Toggle sidebar"
              className="flex min-h-11 min-w-11 items-center justify-center text-slate-500 cursor-pointer"
              onClick={() =>
                window.innerWidth < 1024 ? setMobileOpen(!mobileOpen) : setCollapsed(!collapsed)
              }
            >
              <Icon name="menu" />
            </button>
            <div className="relative w-full max-w-[410px]">
              <Icon name="search" className="absolute left-0 top-3 text-slate-500" />
              <input
                aria-label="Global search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && search.trim()) go(searchTarget);
                }}
                placeholder={
                  role === "CONTRIBUTOR"
                    ? "Search your submissions..."
                    : "Search problems, projects, people..."
                }
                className="min-h-11 w-full bg-transparent pl-8 text-sm outline-none placeholder:text-slate-500"
              />
              {search && role === "DEVELOPER" && route.path === "/developer/dashboard" && (
                <div className="absolute top-12 z-20 w-full rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                  {problems
                    .filter((problem) => problem.title.toLowerCase().includes(search.toLowerCase()))
                    .slice(0, 4)
                    .map((problem) => (
                      <button
                        key={problem.id}
                        type="button"
                        className="min-h-11 w-full rounded p-2 text-left text-sm hover:bg-teal-50 cursor-pointer"
                        onClick={() => go(`/developer/problems/${problem.id}`)}
                      >
                        {problem.title}
                      </button>
                    ))}
                  <button
                    type="button"
                    className="min-h-11 p-2 text-sm text-teal-800 cursor-pointer"
                    onClick={() => go(searchTarget)}
                  >
                    Search all problems →
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3 sm:gap-5">
            <span className="hidden text-xs text-slate-500 xl:block">
              Let’s build something meaningful.
            </span>
            <button
              type="button"
              aria-label="Open notifications"
              className="relative flex min-h-11 min-w-11 items-center justify-center text-slate-600 cursor-pointer"
              onClick={() => go(notificationsPath)}
            >
              <Icon name="bell" />
              {!notificationsRead && (
                <span className="absolute right-2.5 top-2 h-2 w-2 rounded-full border-2 border-white bg-teal-600" />
              )}
            </button>
            <button
              type="button"
              aria-label="Open profile menu"
              className="cursor-pointer"
              onClick={() => setMenuOpen(true)}
            >
              <Avatar
                name={name}
                size="h-9 w-9"
                src={user?.profile.developer.photoUrl || undefined}
              />
            </button>
          </div>
        </header>
        <main className="mx-auto max-w-[1550px] p-5 lg:p-8">
          {children}
          <PageFooter />
        </main>
      </div>
      <Modal open={menuOpen} title="Account menu" onClose={() => setMenuOpen(false)}>
        <div className="grid gap-2">
          <button
            className={`${secondary} justify-start`}
            onClick={() => go(nav.find((item) => item.label === "My Profile")?.path || nav[0].path)}
          >
            <Icon name="user" /> My Profile
          </button>
          <button
            className={`${secondary} justify-start`}
            onClick={() => go(nav.find((item) => item.label === "Settings")?.path || nav[0].path)}
          >
            <Icon name="settings" /> Settings
          </button>
          <button
            className={`${secondary} justify-start text-rose-700`}
            onClick={() => {
              signOut();
              go("/");
            }}
          >
            <Icon name="logout" /> Log out
          </button>
          <p className="mt-2 text-xs leading-5 text-slate-500">
            Signed in as {name} · {ROLE_LABEL[role]}
          </p>
        </div>
      </Modal>
    </div>
  );
}

export function PublicLayout({ children }: { children: ReactNode }) {
  const go = (path: string) => {
    navigate(path);
    window.scrollTo(0, 0);
  };
  return (
    <div className="min-h-screen bg-[#f7f9fa] font-sans text-[#1d2935]">
      <header className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-6 py-6">
        <Logo onClick={() => go("/")} />
        <nav className="flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            className={`${secondary} hidden sm:inline-flex`}
            onClick={() => go("/login?next=%2Fdeveloper%2Fproblems")}
          >
            Explore problems
          </button>
          <button type="button" className={primary} onClick={() => go("/login")}>
            Log in
            <Icon name="arrow" />
          </button>
        </nav>
      </header>
      {children}
    </div>
  );
}

export function AuthShell({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto my-6 max-w-xl px-5 pb-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
        <span className="text-xs font-medium tracking-widest text-teal-700">{eyebrow}</span>
        <h1 className="mb-3 mt-4 text-3xl font-semibold tracking-tight">{title}</h1>
        <p className="mb-6 text-sm leading-6 text-slate-600">{subtitle}</p>
        {children}
      </div>
    </main>
  );
}
