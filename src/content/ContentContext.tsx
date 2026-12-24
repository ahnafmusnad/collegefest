/**
 * ContentProvider — keeps the whole site in sync with the published
 * content document.
 *
 * Resolution order (first paint → settled):
 *   1. Factory defaults baked into the bundle (site always renders)
 *   2. localStorage snapshot of the last published doc (instant paint)
 *   3. Supabase `site_content` row id='published' (the live committed doc)
 *      — deep-merged over the defaults; realtime updates apply on save.
 */
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  buildDefaultContent,
  mergeDeep,
  normalizeContent,
  THEME_COLOR_CSS_VARS,
  type SiteContent,
  type ThemeColors,
} from './defaultContent';
import {
  supabase,
  isSupabaseConfigured,
  SITE_CONTENT_TABLE,
  PUBLISHED_ROW_ID,
} from '../lib/supabase';

export type RemoteStatus =
  | 'preview' // Supabase env vars not set — admin saves to this browser only
  | 'loading' // fetching the published document
  | 'connected' // live document loaded (or confirmed absent)
  | 'error'; // fetch failed — defaults are being served

export interface PublishResult {
  ok: boolean;
  /** True when saved only to this browser (Supabase not configured). */
  preview?: boolean;
  error?: string;
}

export interface ContentContextValue {
  content: SiteContent;
  remoteStatus: RemoteStatus;
  lastSavedAt: string | null;
  lastSavedBy: string | null;
  /** Publish a full content document. Used by the admin panel. */
  publishContent: (next: SiteContent) => Promise<PublishResult>;
  /** Delete the published row → site falls back to factory defaults. */
  resetToFactoryDefaults: () => Promise<PublishResult>;
  /** Re-pull the published document from Supabase. */
  refreshContent: () => Promise<void>;
}

const ContentContext = createContext<ContentContextValue | null>(null);

export const useContent = (): ContentContextValue => {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useContent must be used within <ContentProvider>');
  return ctx;
};

/** Convenience: just the content document (used all over the site). */
export const useSiteContent = (): SiteContent => useContext(ContentContext)!.content;

// Older stored documents do not carry the migration marker. Do not inherit
// the factory marker when merging them over the current defaults.
const mergeStoredContent = (stored: unknown): SiteContent => {
  const merged = mergeDeep(buildDefaultContent(), stored);
  if (!stored || typeof stored !== 'object' || !('cubeAndColourMigrationDone' in stored)) {
    merged.cubeAndColourMigrationDone = false;
  }
  if (!stored || typeof stored !== 'object' || !('chessMigrationDone' in stored)) {
    merged.chessMigrationDone = false;
  }
  if (!stored || typeof stored !== 'object' || !('onlineRosterMigrationDone' in stored)) {
    merged.onlineRosterMigrationDone = false;
  }
  if (!stored || typeof stored !== 'object' || !('chessOnlineMigrationDone' in stored)) {
    merged.chessOnlineMigrationDone = false;
  }
  // Rulebook backfills: a snapshot saved before these markers existed must not
  // inherit the factory's `true`, or its old placeholder copy is never upgraded.
  if (!stored || typeof stored !== 'object' || !('onlineWritingRulesMigrationDone' in stored)) {
    merged.onlineWritingRulesMigrationDone = false;
  }
  if (!stored || typeof stored !== 'object' || !('albumCoverRulesMigrationDone' in stored)) {
    merged.albumCoverRulesMigrationDone = false;
  }
  // Host names: a snapshot saved before the clubs were named must not inherit
  // the factory's `true`, or its blank hosts would never be filled in.
  if (!stored || typeof stored !== 'object' || !('onlineHostMigrationDone' in stored)) {
    merged.onlineHostMigrationDone = false;
  }
  // A snapshot published while the festival ran 25–26 December must not inherit
  // the factory's `true`, or its old dates would never be moved.
  if (!stored || typeof stored !== 'object' || !('festDatesMigrationDone' in stored)) {
    merged.festDatesMigrationDone = false;
  }
  // The fest page's days must be rebuilt on snapshots that still list retired
  // trials, so the marker cannot be inherited from the factory defaults.
  if (!stored || typeof stored !== 'object' || !('scheduleRebuildMigrationDone' in stored)) {
    merged.scheduleRebuildMigrationDone = false;
  }
  // Announced hours: a snapshot saved while every slot still read "TBA" must
  // not inherit the factory's marker, or it would keep the empty timetable.
  if (!stored || typeof stored !== 'object' || !('scheduleTimesAnnouncedMigrationDone' in stored)) {
    merged.scheduleTimesAnnouncedMigrationDone = false;
  }
  if (!stored || typeof stored !== 'object' || !('chessFormatV2MigrationDone' in stored)) {
    merged.chessFormatV2MigrationDone = false;
  }
  if (!stored || typeof stored !== 'object' || !('moviePosterRulesMigrationDone' in stored)) {
    merged.moviePosterRulesMigrationDone = false;
  }
  if (!stored || typeof stored !== 'object' || !('defendCharacterRulesMigrationDone' in stored)) {
    merged.defendCharacterRulesMigrationDone = false;
  }
  if (!stored || typeof stored !== 'object' || !('aiPosterRulesMigrationDone' in stored)) {
    merged.aiPosterRulesMigrationDone = false;
  }
  if (!stored || typeof stored !== 'object' || !('sponsorBrandsMigrationDone' in stored)) {
    merged.sponsorBrandsMigrationDone = false;
  }
  if (!stored || typeof stored !== 'object' || !('platinumSponsorOrderMigrationDone' in stored)) {
    merged.platinumSponsorOrderMigrationDone = false;
  }
  if (!stored || typeof stored !== 'object' || !('jamunaGoldSponsorMigrationDone' in stored)) {
    merged.jamunaGoldSponsorMigrationDone = false;
  }
  // The expanded adjudicator roster must be backfilled into snapshots saved
  // before these profiles existed, so the marker cannot be inherited either.
  if (!stored || typeof stored !== 'object' || !('adjudicatorRosterMigrationDone' in stored)) {
    merged.adjudicatorRosterMigrationDone = false;
  }
  if (!stored || typeof stored !== 'object' || !('adjudicatorRosterV2MigrationDone' in stored)) {
    merged.adjudicatorRosterV2MigrationDone = false;
  }
  if (!stored || typeof stored !== 'object' || !('adjudicatorRosterV3MigrationDone' in stored)) {
    merged.adjudicatorRosterV3MigrationDone = false;
  }
  return normalizeContent(merged);
};

const CACHE_KEY = 'cdcc_content_cache_v2';

const readCache = (): SiteContent | null => {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    return mergeStoredContent(JSON.parse(raw));
  } catch {
    return null;
  }
};

const writeCache = (doc: SiteContent) => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(doc));
  } catch {
    /* cache is best-effort */
  }
};

const clearCache = () => {
  try {
    localStorage.removeItem(CACHE_KEY);
  } catch {
    /* ignore */
  }
};

const HEX_OR_FN = /^(#[0-9a-fA-F]{3,8}|rgba?\([\d\s.,%]+\)|hsla?\([\d\s.,%]+\))$/;

/** Writes the admin's accent-color overrides into a scoped <style> tag.
 *  Scoped to `:not([data-theme="gold"])` so any future gold palette wins. */
const applyThemeColors = (colors: ThemeColors) => {
  if (typeof document === 'undefined') return;
  let styleEl = document.getElementById(
    'cdcc-theme-overrides'
  ) as HTMLStyleElement | null;
  const declarations: string[] = [];
  (Object.keys(THEME_COLOR_CSS_VARS) as (keyof ThemeColors)[]).forEach((key) => {
    const value = colors[key]?.trim();
    if (value && HEX_OR_FN.test(value)) {
      declarations.push(`  ${THEME_COLOR_CSS_VARS[key]}: ${value} !important;`);
    }
  });
  if (declarations.length === 0) {
    styleEl?.remove();
    return;
  }
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'cdcc-theme-overrides';
    document.head.appendChild(styleEl);
  }
  styleEl.textContent = `:root:not([data-theme="gold"]) {\n${declarations.join('\n')}\n}`;
};

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [content, setContent] = useState<SiteContent>(
    () => readCache() ?? normalizeContent(buildDefaultContent())
  );
  const [remoteStatus, setRemoteStatus] = useState<RemoteStatus>(
    isSupabaseConfigured ? 'loading' : 'preview'
  );
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const [lastSavedBy, setLastSavedBy] = useState<string | null>(null);
  const contentRef = useRef(content);
  contentRef.current = content;

  const fetchPublished = useCallback(async (): Promise<void> => {
    if (!supabase) {
      setRemoteStatus('preview');
      return;
    }
    try {
      const { data, error } = await supabase
        .from(SITE_CONTENT_TABLE)
        .select('content, updated_at, updated_by')
        .eq('id', PUBLISHED_ROW_ID)
        .maybeSingle();
      if (error) throw error;
      if (data?.content) {
        const merged = mergeStoredContent(data.content);
        setContent(merged);
        writeCache(merged);
        setLastSavedAt(data.updated_at ?? null);
        setLastSavedBy(data.updated_by ?? null);
      }
      setRemoteStatus('connected');
    } catch (err) {
      console.error('[cdcc] Failed to load published content:', err);
      setRemoteStatus('error');
    }
  }, []);

  useEffect(() => {
    fetchPublished();
    if (!supabase) return;
    const client = supabase;
    // Live-sync: when any committee member publishes, everyone sees it.
    const channel = client
      .channel('cdcc-site-content')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: SITE_CONTENT_TABLE },
        () => fetchPublished()
      )
      .subscribe();
    return () => {
      client.removeChannel(channel);
    };
  }, [fetchPublished]);

  // Re-apply accent overrides whenever the theme slice changes.
  useEffect(() => {
    applyThemeColors(content.theme.colors);
  }, [content.theme.colors]);

  const publishContent = useCallback(
    async (next: SiteContent): Promise<PublishResult> => {
      const doc = normalizeContent(next);
      if (!supabase) {
        // Preview mode: persist only to this browser.
        writeCache(doc);
        setContent(doc);
        setLastSavedAt(new Date().toISOString());
        return { ok: true, preview: true };
      }
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        const updatedAt = new Date().toISOString();
        const { error } = await supabase.from(SITE_CONTENT_TABLE).upsert(
          {
            id: PUBLISHED_ROW_ID,
            content: doc,
            updated_at: updatedAt,
            updated_by: session?.user?.id ?? null,
          },
          { onConflict: 'id' }
        );
        if (error) throw error;
        setContent(doc);
        writeCache(doc);
        setRemoteStatus('connected');
        setLastSavedAt(updatedAt);
        setLastSavedBy(session?.user?.id ?? null);
        return { ok: true };
      } catch (err) {
        console.error('[cdcc] Publish failed:', err);
        return {
          ok: false,
          error:
            err instanceof Error
              ? err.message
              : 'Could not save to the database. Check your connection and permissions.',
        };
      }
    },
    []
  );

  const resetToFactoryDefaults = useCallback(async (): Promise<PublishResult> => {
    const factory = normalizeContent(buildDefaultContent());
    if (!supabase) {
      clearCache();
      setContent(factory);
      setLastSavedAt(null);
      setLastSavedBy(null);
      return { ok: true, preview: true };
    }
    try {
      const { error } = await supabase
        .from(SITE_CONTENT_TABLE)
        .delete()
        .eq('id', PUBLISHED_ROW_ID);
      if (error) throw error;
      clearCache();
      setContent(factory);
      setLastSavedAt(null);
      setLastSavedBy(null);
      return { ok: true };
    } catch (err) {
      console.error('[cdcc] Factory reset failed:', err);
      return {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : 'Could not reset. Check your connection and permissions.',
      };
    }
  }, []);

  const value: ContentContextValue = {
    content,
    remoteStatus,
    lastSavedAt,
    lastSavedBy,
    publishContent,
    resetToFactoryDefaults,
    refreshContent: fetchPublished,
  };

  return (
    <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
  );
};
