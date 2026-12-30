// Marca de "cuenta recién creada" para medir el registro en GA4.
// El alta se confirma en /api/auth/callback, que redirige sin pintar página, y
// el dashboard no carga Analytics. El callback deja una cookie de vida corta y
// la primera página que se pinta (SignupEvent.astro) envía el evento y la borra.
import type { AstroCookies } from 'astro';
import type { User } from '@supabase/supabase-js';

/** Mismo nombre que lee SignupEvent.astro. */
export const SIGNUP_COOKIE = 'wisdo_signup';

export type SignupMethod = 'email' | 'google';

const NEW_ACCOUNT_WINDOW_MS = 60_000;

/** True si este inicio de sesión es el que confirma la cuenta. No sirve
 *  created_at: con magic link el usuario se crea al pedir el enlace, no al
 *  abrirlo. Las dos fechas las pone Supabase, así que no depende de nuestro reloj. */
export function isNewAccount(user: Pick<User, 'email_confirmed_at' | 'last_sign_in_at'> | null): boolean {
  const confirmed = Date.parse(user?.email_confirmed_at ?? '');
  const signedIn = Date.parse(user?.last_sign_in_at ?? '');
  return Math.abs(signedIn - confirmed) < NEW_ACCOUNT_WINDOW_MS;
}

export function flagSignup(cookies: AstroCookies, user: User | null, method: SignupMethod) {
  if (!isNewAccount(user)) return;
  // La lee el navegador, por eso no es httpOnly. Solo dice el método.
  cookies.set(SIGNUP_COOKIE, method, {
    path: '/',
    maxAge: 600,
    sameSite: 'lax',
    secure: import.meta.env.PROD,
  });
}
