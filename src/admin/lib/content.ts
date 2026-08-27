import { doc, getDoc, onSnapshot, setDoc, serverTimestamp } from "firebase/firestore";
import { DEFAULT_CONTENT } from "../defaults";
import type { SiteContent } from "../types";
import { getFirebase } from "./firebase";

const LOCAL_KEY = "codermax.site.content";
const DOC_PATH = ["cms", "celfix"] as const;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function readLocalContent(): SiteContent {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (!raw) return clone(DEFAULT_CONTENT);
    return { ...clone(DEFAULT_CONTENT), ...(JSON.parse(raw) as SiteContent) };
  } catch {
    return clone(DEFAULT_CONTENT);
  }
}

export function writeLocalContent(content: SiteContent) {
  const next = { ...content, updatedAt: new Date().toISOString() };
  localStorage.setItem(LOCAL_KEY, JSON.stringify(next));
  return next;
}

export async function loadRemoteContent(): Promise<SiteContent> {
  const { db } = getFirebase();
  if (!db) return readLocalContent();
  const snap = await getDoc(doc(db, DOC_PATH[0], DOC_PATH[1]));
  if (!snap.exists()) return readLocalContent();
  const data = snap.data() as SiteContent;
  const merged = { ...clone(DEFAULT_CONTENT), ...data };
  writeLocalContent(merged);
  return merged;
}

export async function saveRemoteContent(content: SiteContent) {
  const next = writeLocalContent(content);
  const { db } = getFirebase();
  if (!db) return { remote: false, content: next };
  await setDoc(
    doc(db, DOC_PATH[0], DOC_PATH[1]),
    { ...next, savedAt: serverTimestamp() },
    { merge: true },
  );
  return { remote: true, content: next };
}

/** Live-subscribes to the published content, firing on every "Publicar". */
export function subscribeRemoteContent(onChange: (content: SiteContent) => void): () => void {
  const { db } = getFirebase();
  if (!db) {
    onChange(readLocalContent());
    return () => {};
  }
  return onSnapshot(
    doc(db, DOC_PATH[0], DOC_PATH[1]),
    (snap) => {
      if (!snap.exists()) {
        onChange(readLocalContent());
        return;
      }
      const data = snap.data() as SiteContent;
      const merged = { ...clone(DEFAULT_CONTENT), ...data };
      writeLocalContent(merged);
      onChange(merged);
    },
    () => onChange(readLocalContent()),
  );
}

export function resetContent() {
  const fresh = clone(DEFAULT_CONTENT);
  writeLocalContent(fresh);
  return fresh;
}
