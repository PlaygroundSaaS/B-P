import { pageMetadata } from '@/lib/site-seo';
import { loadSitePhotos } from '@/lib/site-photos-server';
import { Breadcrumbs } from '../public/seo';
import { Copy, PublicPage, SitePhotoFrame } from '../public/components';
export const metadata = pageMetadata('/about');
// The photo is chosen in the Studio's Website photos; saving there refreshes this page straight away.
export const revalidate = 300;
// Jade's own words. The homepage "About Bramble & Petal" button opens this page.
const STORY = [
  'Bramble & Petal began with a love for creativity and a little leap of faith. Starting from scratch, I wanted to build something of my own that allowed me to be present for my two children while doing something that I truly love.',
  'What started as a small idea has grown into a business that has brought so many lovely people into my life. I feel incredibly lucky to meet new faces, hear people’s stories and be part of the moments they’re looking forward to celebrating. Whether it’s a wedding, a special occasion or simply flowers to brighten someone’s day, I love being able to create something alongside them.',
  'I also love supporting and connecting with other small local businesses. At the heart of Bramble & Petal is a genuine love for people, creativity and the little connections that make what I do so special.',
];
export default async function Page() {
  const [photo] = (await loadSitePhotos())['about-page'];
  return <PublicPage><Breadcrumbs path="/about" /><section className={`public-about ${photo ? 'with-photo' : ''}`} id="our-story"><div className="public-section-copy"><h1><span className="public-kicker">ABOUT BRAMBLE &amp; PETAL</span>Our story.</h1><Copy paragraphs={STORY} /></div><SitePhotoFrame photo={photo} sizes="(max-width: 700px) 100vw, 45vw" preload /></section></PublicPage>;
}
