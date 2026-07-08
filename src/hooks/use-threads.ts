import { useCallback, useEffect, useState } from "react";
import {
  type ChatMessage,
  type ChatThread,
  createThread,
  deriveTitle,
  loadThreads,
  makeId,
  saveThreads,
} from "@/lib/threads";

// Module-level cache to survive React StrictMode double effects
let cachedThreads: ChatThread[] | null = null;
const listeners = new Set<(t: ChatThread[]) => void>();

function getInitial(): ChatThread[] {
  if (cachedThreads) return cachedThreads;
  cachedThreads = loadThreads();
  return cachedThreads;
}

function commit(next: ChatThread[]) {
  cachedThreads = next;
  saveThreads(next);
  listeners.forEach((fn) => fn(next));
}

export function useThreads() {
  const [threads, setThreads] = useState<ChatThread[]>(() =>
    typeof window === "undefined" ? [] : getInitial(),
  );

  useEffect(() => {
    // Hydrate on client mount if SSR gave us empty
    if (threads.length === 0 && cachedThreads === null) {
      const loaded = loadThreads();
      cachedThreads = loaded;
      if (loaded.length > 0) setThreads(loaded);
    }
    const cb = (t: ChatThread[]) => setThreads(t);
    listeners.add(cb);
    return () => {
      listeners.delete(cb);
    };
  }, []);

  const upsertThread = useCallback((thread: ChatThread) => {
    const current = cachedThreads ?? loadThreads();
    const idx = current.findIndex((t) => t.id === thread.id);
    const next =
      idx >= 0
        ? [...current.slice(0, idx), thread, ...current.slice(idx + 1)]
        : [thread, ...current];
    next.sort((a, b) => b.updatedAt - a.updatedAt);
    commit(next);
  }, []);

  const deleteThread = useCallback((id: string) => {
    const current = cachedThreads ?? loadThreads();
    commit(current.filter((t) => t.id !== id));
  }, []);

  const newThread = useCallback((seed?: string) => {
    const t = createThread(seed);
    const current = cachedThreads ?? loadThreads();
    commit([t, ...current]);
    return t;
  }, []);

  const appendMessage = useCallback(
    (threadId: string, message: Omit<ChatMessage, "id" | "createdAt"> & { id?: string }) => {
      const current = cachedThreads ?? loadThreads();
      const idx = current.findIndex((t) => t.id === threadId);
      if (idx < 0) return;
      const t = current[idx];
      const msg: ChatMessage = {
        id: message.id ?? makeId("msg"),
        role: message.role,
        content: message.content,
        createdAt: Date.now(),
      };
      const nextMessages = [...t.messages, msg];
      const nextTitle =
        t.messages.length === 0 && msg.role === "user" ? deriveTitle(msg.content) : t.title;
      const nextThread: ChatThread = {
        ...t,
        title: nextTitle,
        updatedAt: Date.now(),
        messages: nextMessages,
      };
      const next = [...current];
      next[idx] = nextThread;
      next.sort((a, b) => b.updatedAt - a.updatedAt);
      commit(next);
    },
    [],
  );

  return { threads, newThread, upsertThread, deleteThread, appendMessage };
}

export function useThread(id: string | undefined) {
  const { threads } = useThreads();
  return threads.find((t) => t.id === id);
}