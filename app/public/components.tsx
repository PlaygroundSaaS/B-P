import { businessSchema, EMAIL, OPENING_HOURS, PHONE_DISPLAY, PHONE_E164 } from '@/lib/site-seo';
import { StructuredData } from './seo';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { SitePhoto } from '@/lib/site-photos';
import PublicHeader from '../public-header';

export function Brand() { return <span className="public-brand-lockup"><Image src="/assets/brand-mark.webp" width={78} height={70} alt="" /><span>BRAMBLE &amp; PETAL<small>FLORIST STUDIO</small></span></span>; }
export function Arrow() { return <span aria-hidden="true">⟶</span>; }
export function TextLink({ href, children }: { href: string; children: ReactNode }) { return <Link className="public-text-link" href={href}>{children}<Arrow /></Link>; }
export function Intro({ label, title, children }: { label: string; title: ReactNode; children?: ReactNode }) { return <div className="public-intro"><p className="public-kicker">{label}</p><h2>{title}</h2>{children && <p className="public-copy">{children}</p>}</div>; }
export function PhotoFrame({ src, alt, className = '', sizes = '(max-width: 700px) 100vw, 50vw', position = 'center', preload = false, caption }: { src: string; alt: string; className?: string; sizes?: string; position?: string; preload?: boolean; caption?: string }) { return <figure className={`public-photo ${className}`}><Image src={src} alt={alt} fill sizes={sizes} preload={preload} style={{objectPosition:position}} />{caption && <figcaption className="public-photo-caption">{caption}</figcaption>}</figure>; }
/** Paragraphs of body copy, one per item. */
export function Copy({ paragraphs, className = '' }: { paragraphs: readonly string[]; className?: string }) { return <div className={`public-copy-stack ${className}`}>{paragraphs.map(text => <p key={text} className="public-copy">{text}</p>)}</div>; }
/** A photo Jade chooses in the Studio's Website photos. Shows nothing if the spot has been left empty. */
export function SitePhotoFrame({ photo, ...frame }: { photo: SitePhoto | null } & Omit<Parameters<typeof PhotoFrame>[0], 'src' | 'alt'>) { return photo && <PhotoFrame src={photo.src} alt={photo.alt} {...frame} />; }
export function PublicFooter() { return <footer className="public-footer" id="contact"><div className="public-footer-top"><Link href="/" aria-label="Bramble and Petal home"><Brand /></Link><div><h2>Let’s create something memorable.</h2></div><div><p className="public-kicker">A CONVERSATION STARTS HERE</p><a href={`mailto:${EMAIL}`}>{EMAIL}</a><br /><a href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a><p className="public-footer-hours"><span>Opening hours</span>{OPENING_HOURS}</p><p>Based in Southampton, creating wedding, funeral and event flowers across the New Forest and Hampshire. Consultations by arrangement.</p></div></div><div className="public-footer-bottom"><span>© {new Date().getFullYear()} Bramble &amp; Petal</span><nav aria-label="Footer navigation"><Link href="/about">About</Link><Link href="/gallery">Gallery</Link><Link href="/our-studio">Our studio</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link></nav></div></footer>; }
export function PublicPage({ children, className = '' }: { children: ReactNode; className?: string }) { return <div className={`public-site ${className}`}><a className="public-skip" href="#main-content">Skip to content</a><StructuredData value={businessSchema} /><PublicHeader /><main id="main-content">{children}</main><PublicFooter /></div>; }
export function ConsultationCTA({ occasion = '', children = 'Start your consultation' }: { occasion?: string; children?: ReactNode }) { return <Link className="public-button" href={`/client-studio${occasion ? `?occasion=${encodeURIComponent(occasion)}` : ''}`}>{children}<Arrow /></Link>; }
