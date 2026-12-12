import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import type { Session } from "@supabase/supabase-js";
import { supabase, supabaseReady, supabaseUrl, supabaseAnonKey } from "./supabase";

interface AuthCtx {
  session: Session | null;
  loading: boolean;
  signInWithPassword: (email: string, password: string) => Promise<{ error: string | null }>;
  signUpWithPassword: (email: string, password: string) => Promise<{ error: string | null; needsConfirm?: boolean }>;
  resetPassword: (email: string) => Promise<{ error: string | null }>;
  updatePassword: (password: string) => Promise<{ error: string | null }>;
  /** True after arriving via a password-recovery email link, until a new password is saved. */
  recovery: boolean;
  clearRecovery: () => void;
  signOut: () => Promise<void>;
}

const Ctx = createContext<AuthCtx>({
  session: null,
  loading: true,
  signInWithPassword: async () => ({ error: null }),
  signUpWithPassword: async () => ({ error: null }),
  resetPassword: async () => ({ error: null }),
  updatePassword: async () => ({ error: null }),
  recovery: false,
  clearRecovery: () => {},
  signOut: async () => {},
});
export const useAuth = () => useContext(Ctx);

/** Sign-in is limited to company email addresses. This is the first line of
 *  defense (better UX); the authoritative check lives server-side in Supabase
 *  (a BEFORE INSERT trigger on auth.users that rejects other domains). */
/** Fetch failures surface as "" or "{}" from supabase-js; show something human. */
const looksLikeNetworkError = (raw: string) => raw === "" || raw === "{}" || /fetch|network/i.test(raw);

/** Map meaningful HTTP statuses to honest messages (else null → keep raw). */
function statusMessage(error: unknown): string | null {
  const status = (error as { status?: number }).status;
  if (!status) return null;
  if (status === 429) {
    return "Too many attempts from this internet connection. The server temporarily rate-limits after many tries; wait about an hour, then try exactly once. (Tip: it works right away on another connection, e.g. mobile hotspot.)";
  }
  if (status >= 500) {
    return `The server answered with an error (HTTP ${status}). Please try again in a few minutes.`;
  }
  return null;
}

/** When a request fails at the network layer, probe the backend two ways and
 *  name the actual culprit in the error message, so nobody has to guess.
 *  1) simple GET (no custom headers, no CORS preflight)  -> is the host reachable?
 *  2) GET with a custom header (forces an OPTIONS preflight) -> do filters break API calls? */
async function diagnoseNetwork(): Promise<string> {
  const host = supabaseUrl.replace(/^https?:\/\//, "");
  const probe = async (init?: RequestInit) => {
    try { await fetch(`${supabaseUrl}/auth/v1/health`, init); return true; } catch { return false; }
  };
  if (!(await probe())) {
    return `This device can't reach the app's server (${host}). A firewall, VPN or DNS filter on this device or network is blocking it.`;
  }
  if (!(await probe({ headers: { apikey: "probe" } }))) {
    return "The server is reachable, but something on this device intercepts the app's API calls. Typical culprits: ad blocker apps (e.g. AdGuard system app), antivirus web protection, or a privacy VPN. Pause it for a moment and try again.";
  }
  // Reads pass; does a write? Deliberately invalid signup: the server answers
  // 422 without creating anything, we only care if the request survives the path.
  const postOk = (async () => {
    try {
      await fetch(`${supabaseUrl}/auth/v1/signup`, {
        method: "POST",
        headers: { apikey: supabaseAnonKey, "Content-Type": "application/json" },
        body: JSON.stringify({ email: "probe@example.com", password: "x" }),
      });
      return true;
    } catch { return false; }
  })();
  if (!(await postOk)) {
    return "Reads reach the server, but write requests from this network are blocked. Since this hits every device on this connection, it's the router or the internet provider's security filter. Quick check: try once via mobile hotspot; if it works there, the home network is the culprit.";
  }
  return "The connection just recovered. Please try again now.";
}

/** Sign-in is limited to this company domain. First line of defense only
 *  (nicer errors); the authoritative check is the BEFORE INSERT trigger on
 *  auth.users, see supabase/migrations/006_banyan_domain.sql. */
export const ALLOWED_EMAIL_DOMAIN = "banyansoftware.com";
/** Individually invited people outside the company domain (exact addresses). */
export const ALLOWED_GUEST_EMAILS = ["isabel.gordalla@hotmail.de", "julian.l.oppelt@gmail.com"];
export const isAllowedWorkEmail = (email: string) => {
  const e = email.trim().toLowerCase();
  return e.endsWith("@" + ALLOWED_EMAIL_DOMAIN) || ALLOWED_GUEST_EMAILS.includes(e);
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [recovery, setRecovery] = useState(false);

  useEffect(() => {
    if (!supabaseReady) { setLoading(false); return; }
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setLoading(false); });
    const { data: sub } = supabase.auth.onAuthStateChange((event, s) => {
      setSession(s);
      if (event === "PASSWORD_RECOVERY") setRecovery(true);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  async function signInWithPassword(email: string, password: string) {
    if (!isAllowedWorkEmail(email)) {
      return { error: `Please sign in with your @${ALLOWED_EMAIL_DOMAIN} work email.` };
    }
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (!error) return { error: null };
    const raw = (error.message || "").trim();
    if (/invalid login credentials/i.test(raw)) {
      return { error: "Wrong email or password. New here? Use 'Create account' below." };
    }
    const special = statusMessage(error);
    if (special) return { error: special };
    if (looksLikeNetworkError(raw)) return { error: await diagnoseNetwork() };
    return { error: raw || "Couldn't sign in. Please try again." };
  }

  async function signUpWithPassword(email: string, password: string) {
    if (!isAllowedWorkEmail(email)) {
      return { error: `Please sign up with your @${ALLOWED_EMAIL_DOMAIN} work email.` };
    }
    if (password.length < 8) {
      return { error: "Please choose a password with at least 8 characters." };
    }
    const { data, error } = await supabase.auth.signUp({ email: email.trim(), password });
    if (error) {
      const raw = (error.message || "").trim();
      if (/already registered/i.test(raw)) {
        return { error: "This email already has an account. Use 'Sign in' instead." };
      }
      if (/database error/i.test(raw)) {
        return { error: "This address isn't unlocked on the server yet. Ping Isabel to add it to the allowlist." };
      }
      const special = statusMessage(error);
      if (special) return { error: special };
      if (looksLikeNetworkError(raw)) return { error: await diagnoseNetwork() };
      return { error: raw || "Couldn't create your account. Please try again." };
    }
    // With email confirmation disabled Supabase returns a session right away.
    // If confirmation is still enabled there is no session yet and a mail went out.
    if (!data.session) return { error: null, needsConfirm: true };
    return { error: null };
  }

  async function resetPassword(email: string) {
    if (!isAllowedWorkEmail(email)) {
      return { error: `Please use your @${ALLOWED_EMAIL_DOMAIN} work email.` };
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: window.location.origin + window.location.pathname,
    });
    if (!error) return { error: null };
    const raw = (error.message || "").trim();
    const special = statusMessage(error);
    if (special) return { error: special };
    if (looksLikeNetworkError(raw)) return { error: await diagnoseNetwork() };
    return { error: raw || "Couldn't send the reset email. Please try again." };
  }

  async function updatePassword(password: string) {
    if (password.length < 8) {
      return { error: "Please choose a password with at least 8 characters." };
    }
    const { error } = await supabase.auth.updateUser({ password });
    if (!error) { setRecovery(false); return { error: null }; }
    const raw = (error.message || "").trim();
    if (/same password/i.test(raw)) return { error: "That's already your current password. Pick a different one." };
    return { error: raw || "Couldn't save the new password. Please try again." };
  }

  async function signOut() { await supabase.auth.signOut(); }

  return <Ctx.Provider value={{ session, loading, signInWithPassword, signUpWithPassword, resetPassword, updatePassword, recovery, clearRecovery: () => setRecovery(false), signOut }}>{children}</Ctx.Provider>;
}

/** Gate for protected routes. In demo mode (no Supabase env) it lets everything
 *  through so the app stays fully usable until the backend is configured. */
export function RequireAuth({ children }: { children: ReactNode }) {
  const { session, loading } = useAuth();
  if (!supabaseReady) return <>{children}</>;
  if (loading) return <div style={{ minHeight: "100dvh", display: "grid", placeItems: "center", fontFamily: "var(--font-body)", color: "var(--text-secondary)" }}>…</div>;
  if (!session) return <Navigate to="/" replace />;
  return <>{children}</>;
}
