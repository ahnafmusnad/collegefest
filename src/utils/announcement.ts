import type { AnnouncementSettings } from '../content/defaultContent';

const MEHFIL_ANNOUNCEMENT: AnnouncementSettings = {
  show: true,
  text: 'Mehfil-E-Suroor registration is now open!',
  link: '/#mehfil-e-suroor',
  linkLabel: 'View details',
};

type AnnouncementId = 'mehfil' | 'custom';

export function selectAnnouncement(
  custom: AnnouncementSettings,
  mehfilEnabled: boolean,
  dismissed: Partial<Record<AnnouncementId, boolean>>,
): { id: AnnouncementId; settings: AnnouncementSettings } | null {
  if (mehfilEnabled && !dismissed.mehfil) {
    return { id: 'mehfil', settings: MEHFIL_ANNOUNCEMENT };
  }
  const isPreviousMehfilAnnouncement = !custom.popup &&
    custom.link?.trim() === MEHFIL_ANNOUNCEMENT.link && custom.text.trim() === MEHFIL_ANNOUNCEMENT.text;
  return custom.show && custom.text.trim() && !dismissed.custom && !isPreviousMehfilAnnouncement
    ? { id: 'custom', settings: custom }
    : null;
}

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
