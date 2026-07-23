import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase, ADMIN_EMAIL } from "@/lib/supabase";

interface AdminAuthState {
  session: Session | null;
  loading: boolean;
  isAdmin: boolean;
}

/**
 * Tracks the current Supabase auth session and whether it belongs to the
 * single configured admin account (VITE_ADMIN_EMAIL). Used by /admin to
 * gate the dashboard behind sign-in.
 */
export function useAdminAuth(): AdminAuthState {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSession(data.session);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      if (!mounted) return;
      setSession(newSession);
      setLoading(false);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const isAdmin =
    !!session?.user?.email &&
    !!ADMIN_EMAIL &&
    session.user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  return { session, loading, isAdmin };
}

export async function signInWithEmail(email: string, password: string) {
  return supabase.auth.signInWithPassword({ email, password });
}

export async function signInWithGoogle() {
  return supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${window.location.origin}/admin` },
  });
}

export async function signOut() {
  return supabase.auth.signOut();
}
