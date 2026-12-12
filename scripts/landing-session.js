// Runs before the prerendered landing content can paint. A stored token
// indicates only that the router should attempt to restore the session.
try {
  if (localStorage.getItem('refresh_token')) {
    document.documentElement.setAttribute('data-session-restore', '')
  }
} catch {
  // If storage is unavailable, leave the public landing visible.
}
