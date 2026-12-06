import ServiceFAQs from './service-faqs';
import { EMAIL, PHONE_DISPLAY, PHONE_E164, serviceSchema, type PublicPath } from '@/lib/site-seo';
import { Breadcrumbs, StructuredData } from './seo';
import type { SectionPhotos } from '@/lib/site-photos';
import { PublicPage, SitePhotoFrame, Copy } from './components';
export type ServiceContent = {
  /** Small capitals above the title, read as part of the page heading. */
  label: string;
  title: string;
  subheading?: string;
  description: readonly string[];
  /** A titled block of copy straight after the page heading, such as Our studio's “A little look inside Bramble & Petal”. */
  feature?: { title: React.ReactNode; paragraphs: readonly string[] };
  /** A heading above the numbered sections, such as “What we offer”. */
  sectionsTitle?: string;
  sections: readonly { title: string; text: string }[];
  /** A titled list after the numbered sections. */
  list?: { title: string; items: readonly string[] };
  closing: string;
};
// photos come from the page's section in the Studio's Website photos: the top
// of the page first, then one beside each section. Any of them can be empty.
// Jade asked for no "Start a conversation" or "Enquire" buttons on these pages:
// the header's Enquire button and the contact details at the end stay.
export default function ServicePage({ content, photos, children, path }: { content: ServiceContent; photos: SectionPhotos; children?: React.ReactNode; path: PublicPath }) {
 const [top = null, ...beside] = photos;
 const SectionHeading = content.sectionsTitle ? 'h3' : 'h2';
 return <PublicPage><Breadcrumbs path={path} />{path !== '/our-studio' && <StructuredData value={serviceSchema(path)} />}
  <section className={`public-service-hero ${top ? '' : 'public-service-hero-type'}`}><div className="public-section-copy"><h1><span className="public-kicker">{content.label}</span>{content.title}</h1>{content.subheading && <p className="public-service-subheading">{content.subheading}</p>}<Copy paragraphs={content.description} /></div>{top ? <SitePhotoFrame photo={top} preload /> : <div className="public-designed-panel" aria-label="Bramble and Petal floral design"><span>B &amp; P</span><p>Considered flowers.<br/><em>A lasting impression.</em></p><small>DESIGNED AROUND YOUR SPACE</small></div>}</section>
  {content.feature && <section className="public-service-feature"><div className="public-wrap"><h2>{content.feature.title}</h2><Copy paragraphs={content.feature.paragraphs} /></div></section>}
  <div className="public-service-sections public-wrap">{content.sectionsTitle && <h2 className="public-sections-title">{content.sectionsTitle}</h2>}{content.sections.map((section,index)=><section key={section.title} className={`public-service-section ${beside[index] ? 'with-photo' : ''}`}><div><p className="public-kicker">0{index+1}</p><SectionHeading>{section.title}</SectionHeading><p className="public-copy">{section.text}</p></div><SitePhotoFrame photo={beside[index] ?? null} /></section>)}</div>
  {content.list && <section className="public-service-list public-wrap"><h2>{content.list.title}</h2><ul>{content.list.items.map(item => <li key={item}>{item}</li>)}</ul></section>}
  {children}<ServiceFAQs path={path} />
  <section className="public-page-closing public-wrap"><p className="public-kicker">LET’S BEGIN</p><h2>{content.closing}</h2><p className="public-closing-contact"><a href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a><span aria-hidden="true">·</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p></section></PublicPage>;
}
