import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { authErrorMessage, getFirebase } from "./firebase";

export type AdminUser = { email: string; name: string };

const SESSION_KEY = "codermax.admin.session";

type AuthCtx = {
  user: AdminUser | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const Ctx = createContext<AuthCtx | null>(null);

function nameFromEmail(email: string): string {
  const local = email.split("@")[0] || email;
  const words = local
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1));
  return words.length ? words.join(" ") : email;
}

function readSession(): AdminUser | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AdminUser>;
    if (!parsed.email) return null;
    return { email: parsed.email, name: parsed.name || nameFromEmail(parsed.email) };
  } catch {
    return null;
  }
}

function writeSession(user: AdminUser | null) {
  if (user) sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
  else sessionStorage.removeItem(SESSION_KEY);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const { auth } = getFirebase();
    if (!auth) {
      setUser(readSession());
      setLoading(false);
      return;
    }
    try {
      const unsub = onAuthStateChanged(auth, (u) => {
        const next = u?.email
          ? { email: u.email, name: u.displayName || nameFromEmail(u.email) }
          : readSession();
        setUser(next);
        setLoading(false);
      });
      return () => unsub();
    } catch {
      setUser(readSession());
      setLoading(false);
    }
  }, []);

  const value = useMemo<AuthCtx>(
    () => ({
      user,
      loading,
      error,
      login: async (email, password) => {
        setError(null);
        const { auth } = getFirebase();
        if (auth) {
          try {
            const cred = await signInWithEmailAndPassword(auth, email, password);
            const resolvedEmail = cred.user.email || email;
            const next = {
              email: resolvedEmail,
              name: cred.user.displayName || nameFromEmail(resolvedEmail),
            };
            writeSession(next);
            setUser(next);
            return;
          } catch (err) {
            const code = (err as { code?: string }).code || "";
            const message = authErrorMessage(code);
            setError(message);
            throw new Error(message);
          }
        }
        if (password.length < 6) {
          const message = "A senha precisa ter pelo menos 6 caracteres.";
          setError(message);
          throw new Error(message);
        }
        const next = { email, name: nameFromEmail(email) };
        writeSession(next);
        setUser(next);
      },
      logout: async () => {
        const { auth } = getFirebase();
        if (auth) {
          try {
            await signOut(auth);
          } catch {
            /* ignore */
          }
        }
        writeSession(null);
        setUser(null);
      },
    }),
    [user, loading, error],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAuth deve ser usado dentro de AuthProvider");
  return ctx;
}
