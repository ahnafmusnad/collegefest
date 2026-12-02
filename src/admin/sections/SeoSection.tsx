import { Field, SectionHeader, Text, Area, ImageInput, Color } from '../fields';
import type { SectionProps } from '../types';
import type { PageType } from '../../types';

const PAGE_LABELS: Record<PageType, string> = {
  home: 'Home',
  description: 'Chronicle (Description)',
  clubs: 'Clubs',
  segments: 'Segments',
  sponsorships: 'Sponsorships',
  organizers: 'Organizers',
  qna: 'Questions & Answers',
};
const PAGE_ORDER: PageType[] = ['home', 'description', 'clubs', 'segments', 'sponsorships', 'organizers', 'qna'];

/** Search & social sharing — what Google and Facebook show for each page. */
export default function SeoSection({ draft, patch }: SectionProps) {
  const seo = draft.seo;
  const setDefault = (key: keyof typeof seo.defaults) => (v: string) =>
    patch((d) => {
      (d.seo.defaults[key] as string) = v;
    });

  return (
    <div>
      <SectionHeader
        title="SEO & Social Sharing"
        blurb="The text and image Google, Facebook, WhatsApp and X show when a page is searched or shared. The site falls back to these defaults; each page can override them below."
      />

      {/* defaults */}
      <div className="rounded-xl border border-iron bg-ink-2/80 p-4 sm:p-5">
        <h3 className="mb-4 font-cinzel text-[15px] font-bold text-bone">Site-wide defaults</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Site name">
            <Text value={seo.defaults.siteName} onChange={setDefault('siteName')} />
          </Field>
          <Field label="Short name" hint='e.g. "CDCC Fest 2026" — used in breadcrumbs & JSON-LD.'>
            <Text value={seo.defaults.shortName} onChange={setDefault('shortName')} />
          </Field>
          <Field label="Canonical site URL">
            <Text value={seo.defaults.siteUrl} onChange={setDefault('siteUrl')} />
          </Field>
          <Field label="Default share image">
            <ImageInput value={seo.defaults.defaultImage} onChange={setDefault('defaultImage')} />
          </Field>
          <Field label="Default image alt text">
            <Text value={seo.defaults.defaultImageAlt} onChange={setDefault('defaultImageAlt')} />
          </Field>
          <Field label="Locale" hint="e.g. en_US">
            <Text value={seo.defaults.locale} onChange={setDefault('locale')} />
          </Field>
          <Field label="Alternate locale" hint="e.g. bn_BD">
            <Text value={seo.defaults.alternateLocale} onChange={setDefault('alternateLocale')} />
          </Field>
          <Field label="Winter theme-color (browser chrome)">
            <Color value={seo.defaults.winterThemeColor} onChange={setDefault('winterThemeColor')} allowClear={false} />
          </Field>
          <Field label="Gold theme-color (browser chrome)">
            <Color value={seo.defaults.goldThemeColor} onChange={setDefault('goldThemeColor')} allowClear={false} />
          </Field>
        </div>
      </div>

      {/* per page */}
      <div className="mt-6 space-y-4">
        {PAGE_ORDER.map((page) => {
          const meta = seo.pages[page];
          if (!meta) return null;
          const setPage = (key: 'title' | 'description' | 'keywords' | 'image' | 'imageAlt' | 'breadcrumbName') => (v: string) =>
            patch((d) => {
              d.seo.pages[page][key] = v;
            });
          return (
            <details key={page} className="group rounded-xl border border-iron bg-ink-2/80">
              <summary className="cursor-pointer select-none px-4 py-3 sm:px-5 font-cinzel text-[14px] font-bold text-bone hover:text-gold-2 transition-colors">
                {PAGE_LABELS[page]}
                <span className="ml-3 font-sans text-[10px] font-normal uppercase tracking-[0.2em] text-ash">/{page === 'home' ? '' : page}</span>
              </summary>
              <div className="space-y-4 border-t border-iron p-4 sm:p-5">
                <Field label="Title (Google headline)" hint="Keep under ~60 characters.">
                  <Text value={meta.title} onChange={setPage('title')} />
                </Field>
                <Field label="Description (Google snippet)" hint="Keep under ~160 characters.">
                  <Area rows={2} value={meta.description} onChange={setPage('description')} />
                </Field>
                <Field label="Keywords" hint="Comma-separated.">
                  <Area rows={2} value={meta.keywords} onChange={setPage('keywords')} />
                </Field>
                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Share image">
                    <ImageInput value={meta.image} onChange={setPage('image')} />
                  </Field>
                  <Field label="Breadcrumb name">
                    <Text value={meta.breadcrumbName} onChange={setPage('breadcrumbName')} />
                  </Field>
                </div>
                <Field label="Share image alt text">
                  <Text value={meta.imageAlt} onChange={setPage('imageAlt')} />
                </Field>
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
