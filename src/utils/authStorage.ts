import { User } from '../types/auth';

const USERS_STORAGE_KEY = 'habit_tracker_registered_users_v1';
const ACTIVE_SESSION_KEY = 'habit_tracker_active_session_v1';

interface StoredUserAccount extends User {
  passwordHash: string; // Basic client-side encoded hash
}

function hashPassword(password: string): string {
  // Simple deterministic client hash for local auth
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return `h_${Math.abs(hash).toString(36)}_${password.length}`;
}

export function getRegisteredUsers(): StoredUserAccount[] {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.error('Failed to load registered users', e);
  }

  // Default initial demo user
  const defaultUser: StoredUserAccount = {
    id: 'user_demo_1',
    name: 'Champion Athlete',
    email: 'demo@tracker.com',
    avatar: '🥋',
    createdAt: new Date().toISOString(),
    passwordHash: hashPassword('password123'),
  };

  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify([defaultUser]));
  } catch {}

  return [defaultUser];
}

export function saveRegisteredUsers(users: StoredUserAccount[]): void {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch (e) {
    console.error('Failed to save users', e);
  }
}

export function getActiveSessionUser(): User | null {
  try {
    const raw = localStorage.getItem(ACTIVE_SESSION_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Failed to load active session', e);
  }
  return null;
}

export function setActiveSessionUser(user: User | null): void {
  try {
    if (user) {
      localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(ACTIVE_SESSION_KEY);
    }
  } catch (e) {
    console.error('Failed to update active session', e);
  }
}

export function registerUser(name: string, email: string, password: string): { success: boolean; user?: User; error?: string } {
  const trimmedName = name.trim();
  const trimmedEmail = email.trim().toLowerCase();

  if (!trimmedName) return { success: false, error: 'Please enter your name' };
  if (!trimmedEmail || !trimmedEmail.includes('@')) return { success: false, error: 'Please enter a valid email address' };
  if (password.length < 4) return { success: false, error: 'Password must be at least 4 characters' };

  const users = getRegisteredUsers();
  const exists = users.some((u) => u.email.toLowerCase() === trimmedEmail);
  if (exists) {
    return { success: false, error: 'An account with this email already exists. Please sign in.' };
  }

  const avatars = ['🥋', '⚡', '🥊', '🔥', '🏆', '🦁', '🦅', '🎯', '✨'];
  const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];

  const newUser: StoredUserAccount = {
    id: `user_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    name: trimmedName,
    email: trimmedEmail,
    avatar: randomAvatar,
    createdAt: new Date().toISOString(),
    passwordHash: hashPassword(password),
  };

  users.push(newUser);
  saveRegisteredUsers(users);

  const safeUser: User = {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    avatar: newUser.avatar,
    createdAt: newUser.createdAt,
  };

  setActiveSessionUser(safeUser);
  return { success: true, user: safeUser };
}

export function loginUser(email: string, password: string): { success: boolean; user?: User; error?: string } {
  const trimmedEmail = email.trim().toLowerCase();
  const users = getRegisteredUsers();
  const found = users.find((u) => u.email.toLowerCase() === trimmedEmail);

  if (!found) {
    return { success: false, error: 'No account found with this email. Please register.' };
  }

  if (found.passwordHash !== hashPassword(password)) {
    return { success: false, error: 'Incorrect password. Please try again.' };
  }

  const safeUser: User = {
    id: found.id,
    name: found.name,
    email: found.email,
    avatar: found.avatar || '🥋',
    createdAt: found.createdAt,
  };

  setActiveSessionUser(safeUser);
  return { success: true, user: safeUser };
}

export function logoutUser(): void {
  setActiveSessionUser(null);
}

