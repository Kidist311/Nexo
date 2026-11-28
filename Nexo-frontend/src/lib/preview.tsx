import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Item } from "./types";

const SAVED_KEY = "nexo-saved";
const PROJECTS_KEY = "nexo-preview-projects";
const REQUESTS_KEY = "nexo-preview-requests";
const READ_KEY = "nexo-preview-notifications-read";

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

interface PreviewContextValue {
  saved: number[];
  toggleSave: (id: number) => void;
  projects: Item[];
  addProject: (item: Item) => void;
  requests: string[];
  addRequest: (title: string) => void;
  notificationsRead: boolean;
  markNotificationsRead: () => void;
}

const PreviewContext = createContext<PreviewContextValue | null>(null);

export function PreviewProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<number[]>(() => readJson<number[]>(SAVED_KEY, []));
  const [projects, setProjects] = useState<Item[]>(() => readJson<Item[]>(PROJECTS_KEY, []));
  const [requests, setRequests] = useState<string[]>(() => readJson<string[]>(REQUESTS_KEY, []));
  const [notificationsRead, setNotificationsRead] = useState<boolean>(() =>
    readJson<boolean>(READ_KEY, false),
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
      window.localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
      window.localStorage.setItem(REQUESTS_KEY, JSON.stringify(requests));
      window.localStorage.setItem(READ_KEY, JSON.stringify(notificationsRead));
    } catch {
      // Browser storage is unavailable; preview state remains in memory.
    }
  }, [saved, projects, requests, notificationsRead]);

  const toggleSave = useCallback((id: number) => {
    setSaved((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id],
    );
  }, []);
  const addProject = useCallback((item: Item) => setProjects((current) => [...current, item]), []);
  const addRequest = useCallback(
    (title: string) => setRequests((current) => [...current, title]),
    [],
  );
  const markNotificationsRead = useCallback(() => setNotificationsRead(true), []);

  const value = useMemo(
    () => ({
      saved,
      toggleSave,
      projects,
      addProject,
      requests,
      addRequest,
      notificationsRead,
      markNotificationsRead,
    }),
    [saved, toggleSave, projects, addRequest, requests, notificationsRead, markNotificationsRead],
  );

  return <PreviewContext.Provider value={value}>{children}</PreviewContext.Provider>;
}

export function usePreview(): PreviewContextValue {
  const value = useContext(PreviewContext);
  if (!value) throw new Error("usePreview must be used inside PreviewProvider");
  return value;
}
