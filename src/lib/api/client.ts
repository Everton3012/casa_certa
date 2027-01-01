import { ApiError, AuthResponse } from "@/types/api";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1"
).replace(/\/+$/, "");

const ACCESS_TOKEN_KEY = "casacerta.accessToken";
const REFRESH_TOKEN_KEY = "casacerta.refreshToken";

export class ApiClientError extends Error {
  status: number;
  code?: string;
  fieldErrors?: Record<string, string>;
  path?: string;

  constructor(error: ApiError) {
    super(error.message || "Erro na comunicação com a API.");
    this.name = "ApiClientError";
    this.status = error.status;
    this.code = error.code;
    this.fieldErrors = error.fieldErrors;
    this.path = error.path;
  }
}

export const tokenStorage = {
  getAccessToken(): string | null {
    if (typeof window === "undefined") return null;
    return window.localStorage.getItem(ACCESS_TOKEN_KEY);
  },
  getRefreshToken(): string | null {
    if (typeof window === "undefined") return null;
    return window.localStorage.getItem(REFRESH_TOKEN_KEY);
  },
  setTokens(accessToken: string, refreshToken: string): void {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
    window.localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  },
  clearTokens(): void {
    if (typeof window === "undefined") return;
    window.localStorage.removeItem(ACCESS_TOKEN_KEY);
    window.localStorage.removeItem(REFRESH_TOKEN_KEY);
  },
};

type AuthClearedListener = () => void;
const authClearedListeners = new Set<AuthClearedListener>();

export function onAuthCleared(listener: AuthClearedListener): () => void {
  authClearedListeners.add(listener);
  return () => {
    authClearedListeners.delete(listener);
  };
}

function notifyAuthCleared(): void {
  authClearedListeners.forEach((listener) => listener());
}

// Single-flight refresh para evitar rotação concorrente do refreshToken
let refreshPromise: Promise<string | null> | null = null;

async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = tokenStorage.getRefreshToken();
  if (!refreshToken) return null;

  if (!refreshPromise) {
    refreshPromise = (async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/auth/refresh`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ refreshToken }),
        });

        if (!res.ok) {
          tokenStorage.clearTokens();
          notifyAuthCleared();
          return null;
        }

        const data: AuthResponse = await res.json();
        tokenStorage.setTokens(data.accessToken, data.refreshToken);
        return data.accessToken;
      } catch {
        return null;
      } finally {
        refreshPromise = null;
      }
    })();
  }

  return refreshPromise;
}

export interface RequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  auth?: boolean;
  skipRefresh?: boolean;
}

async function parseErrorResponse(res: Response, path: string): Promise<ApiClientError> {
  try {
    const data = await res.json();
    if (data && typeof data === "object" && "message" in data) {
      return new ApiClientError({
        status: data.status ?? res.status,
        code: data.code,
        error: data.error,
        message: String(data.message),
        path: data.path ?? path,
        fieldErrors: data.fieldErrors,
        timestamp: data.timestamp,
      });
    }
  } catch {
    // Response without JSON body
  }

  return new ApiClientError({
    status: res.status,
    message: res.statusText || `Erro HTTP ${res.status}`,
    path,
  });
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  const { body, auth = true, skipRefresh = false, headers, ...rest } = options;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${API_BASE_URL}${normalizedPath}`;

  const requestHeaders = new Headers(headers);
  if (body !== undefined && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }

  if (auth) {
    const token = tokenStorage.getAccessToken();
    if (token) {
      requestHeaders.set("Authorization", `Bearer ${token}`);
    }
  }

  const fetchInit: RequestInit = {
    ...rest,
    headers: requestHeaders,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  };

  let res = await fetch(url, fetchInit);

  const isAuthEndpoint =
    normalizedPath.startsWith("/auth/login") ||
    normalizedPath.startsWith("/auth/register") ||
    normalizedPath.startsWith("/auth/refresh");

  if (res.status === 401 && auth && !skipRefresh && !isAuthEndpoint) {
    const newAccessToken = await refreshAccessToken();
    if (newAccessToken) {
      requestHeaders.set("Authorization", `Bearer ${newAccessToken}`);
      res = await fetch(url, { ...fetchInit, headers: requestHeaders });
    }
  }

  if (!res.ok) {
    throw await parseErrorResponse(res, normalizedPath);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  const text = await res.text();
  if (!text) {
    return undefined as T;
  }

  return JSON.parse(text) as T;
}

export function getApiBaseUrl(): string {
  return API_BASE_URL;
}
