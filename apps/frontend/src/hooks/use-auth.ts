import { authClient } from "../lib/auth-client";

export function useAuth() {
  const session = authClient.useSession();
  
  return {
    session: session.data,
    loading: session.isPending,
    error: session.error,
    isAuthenticated: !!session.data?.session,
    user: session.data?.user,
  };
}
