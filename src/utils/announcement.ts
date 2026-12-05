/** Only allow normal web links or same-site paths from the admin content. */
export function resolveAnnouncementLink(value: string | null | undefined): { href: string; external: boolean } | null {
  const link = value?.trim();
  if (!link || /[\u0000-\u001f\u007f\\]/.test(link)) return null;
  if (link.startsWith('/') && !link.startsWith('//')) return { href: link, external: false };
  try {
    const url = new URL(link);
    if ((url.protocol === 'https:' || url.protocol === 'http:') && !url.username && !url.password) {
      return { href: url.href, external: true };
    }
  } catch { /* malformed link */ }
  return null;
}
