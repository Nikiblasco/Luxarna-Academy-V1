type AuthLikeError = { message?: string; code?: string; status?: number } | null | undefined

/** Turns Supabase's technical errors into plain sentences staff can act on. */
export function friendlyAuthError(error: AuthLikeError): string {
  const message = error?.message?.toLowerCase() ?? ''
  const code = error?.code ?? ''

  if (message.includes('invalid login credentials')) return 'Email or password is incorrect.'
  if (code === 'user_already_exists' || message.includes('already registered'))
    return 'An account with this email already exists. Log in instead.'
  if (message.includes('database error saving new user'))
    return 'This Luxarna ID is no longer available. It may have just been used. Check it with your manager.'
  if (code === 'weak_password' || message.includes('password should be'))
    return 'Your password must be at least 8 characters.'
  if (message.includes('email address not authorized'))
    return 'Password reset emails are not set up yet. Ask your manager to reset your password.'
  if (code.includes('rate_limit') || message.includes('rate limit'))
    return 'Too many attempts. Please wait a few minutes and try again.'
  if (message.includes('failed to fetch') || message.includes('network'))
    return 'No internet connection. Check your connection and try again.'
  return 'Something went wrong. Please try again.'
}