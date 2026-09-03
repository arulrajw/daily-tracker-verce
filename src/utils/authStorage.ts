import { User } from '../types/auth';
import { supabase } from '../lib/supabase';

// This is no longer storing in localStorage. We are using Supabase.
// We keep the API signature similar, just async, to minimize refactoring.

export async function getActiveSessionUser(): Promise<User | null> {
  const { data: { session }, error } = await supabase.auth.getSession();
  if (error || !session) return null;
  
  return {
    id: session.user.id,
    name: session.user.user_metadata?.name || 'User',
    email: session.user.email || '',
    avatar: session.user.user_metadata?.avatar_url || '🥋',
    createdAt: session.user.created_at,
  };
}

export async function registerUser(name: string, email: string, password: string): Promise<{ success: boolean; user?: User; error?: string }> {
  const trimmedName = name.trim();
  const trimmedEmail = email.trim().toLowerCase();

  if (!trimmedName) return { success: false, error: 'Please enter your name' };
  if (!trimmedEmail || !trimmedEmail.includes('@')) return { success: false, error: 'Please enter a valid email address' };
  if (password.length < 6) return { success: false, error: 'Password must be at least 6 characters' }; // Supabase requires 6

  const avatars = ['🥋', '⚡', '🥊', '🔥', '🏆', '🦁', '🦅', '🎯', '✨'];
  const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];

  const { data, error } = await supabase.auth.signUp({
    email: trimmedEmail,
    password,
    options: {
      data: {
        name: trimmedName,
        avatar_url: randomAvatar,
      }
    }
  });

  if (error) {
    return { success: false, error: error.message };
  }

  if (data.user) {
    // If you have email confirmation turned on, user might not be able to login immediately
    const safeUser: User = {
      id: data.user.id,
      name: trimmedName,
      email: trimmedEmail,
      avatar: randomAvatar,
      createdAt: data.user.created_at,
    };
    return { success: true, user: safeUser };
  }

  return { success: false, error: 'Unknown error occurred during registration.' };
}

export async function loginUser(email: string, password: string): Promise<{ success: boolean; user?: User; error?: string }> {
  const trimmedEmail = email.trim().toLowerCase();
  
  const { data, error } = await supabase.auth.signInWithPassword({
    email: trimmedEmail,
    password,
  });

  if (error) {
    return { success: false, error: error.message };
  }

  if (data.user) {
    const safeUser: User = {
      id: data.user.id,
      name: data.user.user_metadata?.name || 'User',
      email: data.user.email || trimmedEmail,
      avatar: data.user.user_metadata?.avatar_url || '🥋',
      createdAt: data.user.created_at,
    };
    return { success: true, user: safeUser };
  }

  return { success: false, error: 'Unknown error occurred during login.' };
}

export async function logoutUser(): Promise<void> {
  await supabase.auth.signOut();
}
