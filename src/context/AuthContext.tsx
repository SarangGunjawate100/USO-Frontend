import {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { Gender } from "../types/user";

export interface AuthUser {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  mobile_no?: string;
  role_id?: string;
  gender?: Gender;
  address?: string;
}

export interface SignUpValues {
  first_name: string;
  last_name: string;
  email: string;
  mobile_no: string;
  role_id: string;
  gender: Gender;
  address: string;
  password: string;
}

type AuthResult = { ok: true } | { ok: false; error: string };

export interface RememberedCredentials {
  email: string;
  password: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  signIn: (email: string, password: string, remember?: boolean) => AuthResult;
  signUp: (values: SignUpValues) => AuthResult;
  signOut: () => void;
  rememberedCredentials: RememberedCredentials | null;
}

const ADMIN_EMAIL = "admin@uso.com";
const ADMIN_PASSWORD = "admin123";

const STORAGE_USER_KEY = "uso.auth.user";
const STORAGE_USERS_KEY = "uso.auth.users";
const STORAGE_REMEMBER_KEY = "uso.auth.remember";

interface StoredUser extends AuthUser {
  password: string;
}

const readStoredUsers = (): StoredUser[] => {
  try {
    const raw = localStorage.getItem(STORAGE_USERS_KEY);
    return raw ? (JSON.parse(raw) as StoredUser[]) : [];
  } catch {
    return [];
  }
};

const readCurrentUser = (): AuthUser | null => {
  try {
    const raw =
      sessionStorage.getItem(STORAGE_USER_KEY) ??
      localStorage.getItem(STORAGE_USER_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
};

const readRememberedCredentials = (): RememberedCredentials | null => {
  try {
    const raw = localStorage.getItem(STORAGE_REMEMBER_KEY);
    if (!raw) return null;
    if (raw.startsWith("{")) {
      const parsed = JSON.parse(raw) as Partial<RememberedCredentials>;
      if (parsed && typeof parsed.email === "string" && typeof parsed.password === "string") {
        return { email: parsed.email, password: parsed.password };
      }
    }
    return null;
  } catch {
    return null;
  }
};

const clearStoredUser = () => {
  localStorage.removeItem(STORAGE_USER_KEY);
  sessionStorage.removeItem(STORAGE_USER_KEY);
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => readCurrentUser());
  const [rememberedCredentials, setRememberedCredentials] =
    useState<RememberedCredentials | null>(() => readRememberedCredentials());

  const persistUser = (next: AuthUser, password: string, remember: boolean) => {
    const serialized = JSON.stringify(next);
    clearStoredUser();
    if (remember) {
      localStorage.setItem(STORAGE_USER_KEY, serialized);
      const creds: RememberedCredentials = { email: next.email, password };
      localStorage.setItem(STORAGE_REMEMBER_KEY, JSON.stringify(creds));
      setRememberedCredentials(creds);
    } else {
      sessionStorage.setItem(STORAGE_USER_KEY, serialized);
      localStorage.removeItem(STORAGE_REMEMBER_KEY);
      setRememberedCredentials(null);
    }
    setUser(next);
  };

  const signIn = useCallback<AuthContextValue["signIn"]>(
    (email, password, remember = false) => {
      const normalized = email.toLowerCase().trim();

      if (normalized === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        const adminUser: AuthUser = {
          id: "admin",
          first_name: "Admin",
          last_name: "User",
          email: ADMIN_EMAIL,
        };
        persistUser(adminUser, password, remember);
        return { ok: true };
      }

      const match = readStoredUsers().find(
        (u) => u.email.toLowerCase() === normalized && u.password === password
      );
      if (match) {
        const { password: matchPassword, ...safe } = match;
        persistUser(safe, matchPassword, remember);
        return { ok: true };
      }

      return { ok: false, error: "Invalid email or password." };
    },
    []
  );

  const signUp = useCallback<AuthContextValue["signUp"]>((values) => {
    const normalized = values.email.toLowerCase().trim();
    const existing = readStoredUsers();
    const alreadyExists =
      normalized === ADMIN_EMAIL ||
      existing.some((u) => u.email.toLowerCase() === normalized);

    if (alreadyExists) {
      return { ok: false, error: "An account with this email already exists." };
    }

    const created: StoredUser = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      first_name: values.first_name.trim(),
      last_name: values.last_name.trim(),
      email: normalized,
      mobile_no: values.mobile_no.trim(),
      role_id: values.role_id,
      gender: values.gender,
      address: values.address.trim(),
      password: values.password,
    };

    localStorage.setItem(
      STORAGE_USERS_KEY,
      JSON.stringify([...existing, created])
    );

    const { password: createdPassword, ...safe } = created;
    persistUser(safe, createdPassword, true);
    return { ok: true };
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
    clearStoredUser();
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: user !== null,
      signIn,
      signUp,
      signOut,
      rememberedCredentials,
    }),
    [user, signIn, signUp, signOut, rememberedCredentials]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}

export const STATIC_ADMIN_CREDENTIALS = {
  email: ADMIN_EMAIL,
  password: ADMIN_PASSWORD,
};
