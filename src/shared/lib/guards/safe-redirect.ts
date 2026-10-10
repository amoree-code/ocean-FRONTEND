/** Only same-origin paths are allowed as a post-login target; anything else goes home. */
export function safeRedirect(target?: string): string {
  const isLocalPath =
    !!target && target.startsWith('/') && !target.startsWith('//') && !target.startsWith('/\\');
  return isLocalPath ? target : '/';
}
