"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from "react";
import {
  authApi,
  companiesApi,
  providersApi,
  usersApi,
  tokenStorage,
  onAuthCleared,
  ApiClientError,
} from "@/lib/api";
import {
  CompanyMembershipResponse,
  IndividualProfileResponse,
  LoginRequest,
  RegisterRequest,
  UserResponse,
} from "@/types/api";

interface AuthContextValue {
  user: UserResponse | null;
  individualProfile: IndividualProfileResponse | null;
  memberships: CompanyMembershipResponse[];
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (payload: LoginRequest) => Promise<void>;
  register: (payload: RegisterRequest) => Promise<void>;
  logout: () => Promise<void>;
  refreshContext: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserResponse | null>(null);
  const [individualProfile, setIndividualProfile] =
    useState<IndividualProfileResponse | null>(null);
  const [memberships, setMemberships] = useState<CompanyMembershipResponse[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(true);

  const clearSessionState = useCallback(() => {
    setUser(null);
    setIndividualProfile(null);
    setMemberships([]);
  }, []);

  const refreshContext = useCallback(async () => {
    const token = tokenStorage.getAccessToken();
    if (!token) {
      clearSessionState();
      setIsLoading(false);
      return;
    }

    try {
      const [me, individual, myMemberships] = await Promise.all([
        usersApi.me(),
        providersApi.getMyIndividual().catch((err: unknown) => {
          if (err instanceof ApiClientError && err.status === 404) {
            return null;
          }
          return null;
        }),
        companiesApi.myMemberships().catch(() => [] as CompanyMembershipResponse[]),
      ]);

      setUser(me);
      setIndividualProfile(individual);
      setMemberships(Array.isArray(myMemberships) ? myMemberships : []);
    } catch (err) {
      if (err instanceof ApiClientError && err.status === 401) {
        tokenStorage.clearTokens();
      }
      clearSessionState();
    } finally {
      setIsLoading(false);
    }
  }, [clearSessionState]);

  useEffect(() => {
    refreshContext();
  }, [refreshContext]);

  useEffect(() => {
    return onAuthCleared(() => {
      clearSessionState();
    });
  }, [clearSessionState]);

  const login = useCallback(
    async (payload: LoginRequest) => {
      setIsLoading(true);
      try {
        await authApi.login(payload);
        await refreshContext();
      } catch (err) {
        setIsLoading(false);
        throw err;
      }
    },
    [refreshContext]
  );

  const register = useCallback(
    async (payload: RegisterRequest) => {
      setIsLoading(true);
      try {
        await authApi.register(payload);
        await refreshContext();
      } catch (err) {
        setIsLoading(false);
        throw err;
      }
    },
    [refreshContext]
  );

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } finally {
      clearSessionState();
    }
  }, [clearSessionState]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      individualProfile,
      memberships,
      isAuthenticated: Boolean(user),
      isLoading,
      login,
      register,
      logout,
      refreshContext,
    }),
    [user, individualProfile, memberships, isLoading, login, register, logout, refreshContext]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth deve ser utilizado dentro de <AuthProvider>.");
  }
  return ctx;
}
