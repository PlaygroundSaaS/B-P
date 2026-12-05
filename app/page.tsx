import { EMAIL, pageMetadata, PHONE_DISPLAY, PHONE_E164 } from '@/lib/site-seo';
import Image from 'next/image';
import ClientReviews from './public/reviews';
import { loadPublishedReviews } from '@/lib/public-reviews';
import { loadSitePhotos } from '@/lib/site-photos-server';
import { spotPosition } from '@/lib/site-photos';
import Link from 'next/link';
import EnquiryForm from './enquiry-form';
import { PublicPage, Intro, Copy, SitePhotoFrame, TextLink, ConsultationCTA, Arrow } from './public/components';

export const metadata = pageMetadata('/');
// Re-render at most every five minutes so newly published reviews reach the page HTML.
// Saving website photos in the Studio refreshes the page straight away.
export const revalidate = 300;

// Jade's words for the "Meet the florists & studio" section.
const STUDIO_STORY = [
  'Behind every arrangement is a little thought, a lot of creativity and a genuine love for what we do.',
  'Bramble & Petal is a small, independent florist studio where flowers are made with care and no two days quite look the same. It’s a place for sharing ideas, getting to know one another and creating something meaningful.',
  'Whether you’re popping in for a chat over a cup of tea, bringing along ideas for a special occasion or simply stopping by to talk flowers, you’re always welcome.',
];
const CLIENT_STUDIO = [
  'For our wedding, funeral and corporate clients, the Client Studio provides access to your personalised floral plan, including your consultation details, design choices and agreed pricing.',
  'A place to revisit your ideas, reflect on the details and keep your plans close as everything comes together.',
];

// Homepage order (Jade's notes, December 2026): welcome, the four services,
// the wedding collection photos, the studio, the Client Studio, client
// reviews, then the enquiry form.
export default async function Home() {
  const [reviews, photos] = await Promise.all([loadPublishedReviews(), loadSitePhotos()]);
  const [banner] = photos['home-banner'], [welcome] = photos['home-welcome'];
  const [weddingsCard, funeralsCard, flowersCard] = photos['home-services'];
  const [collectionLarge, collectionDetail, collectionFramed] = photos['home-weddings'];
  const [studioPhoto, floristPhoto] = photos['home-studio'];
  return <PublicPage className="public-home">
    <section className="public-hero" aria-labelledby="home-title"><div className="public-hero-copy"><h1 id="home-title"><span className="public-kicker">SOUTHAMPTON &amp; NEW FOREST FLORIST</span>Bramble &amp; Petal</h1><p className="public-hero-subheading">Your story in every stem.</p><Link className="public-button" href="/gallery">Discover our work<Arrow /></Link><span className="public-hero-signature">Beautiful flowers. Brighter days.</span></div><div className="public-hero-image">{banner && <Image src={banner.src} alt={banner.alt} fill sizes="100vw" unoptimized preload />}</div></section>
    <section className="public-welcome public-split" id="about"><div className="public-section-copy"><Intro label="WELCOME TO BRAMBLE & PETAL" title={<>Thoughtful flowers<br />for every occasion.</>}>Seasonal flowers, thoughtful designs and a personal touch. Whether you’re celebrating something wonderful, marking a special occasion or simply brightening someone’s day, we would love to make your vision come to life.</Intro><TextLink href="/about">About Bramble &amp; Petal</TextLink></div><SitePhotoFrame photo={welcome} /><span className="public-side-note">Seasonal flowers.<br />Expertly arranged.</span></section>
    <section className="public-services public-wrap" id="services" aria-labelledby="services-title"><h2 id="services-title" className="public-services-title">Flowers for all life’s moments.</h2><div className="public-service-grid"><Link href="/weddings" className="public-service"><SitePhotoFrame photo={weddingsCard} sizes="(max-width: 700px) 50vw, 25vw" position={weddingsCard ? spotPosition('home-services', 0, weddingsCard) : undefined} /><div><h3>Weddings</h3><span>Your day in flowers. <Arrow /></span></div></Link><Link href="/funerals" className="public-service"><SitePhotoFrame photo={funeralsCard} sizes="(max-width: 700px) 50vw, 25vw" /><div><h3>Funerals</h3><span>A thoughtful farewell. <Arrow /></span></div></Link><Link href="/corporate" className="public-service public-service-type"><span className="public-placeholder-line" aria-hidden="true">B &amp; P</span><p aria-hidden="true">For spaces.<br />For gatherings.<br /><em>For your business.</em></p><div><h3>Corporate</h3><span>For your business, gatherings and celebrations. <Arrow /></span></div></Link><Link href="/flowers" className="public-service"><SitePhotoFrame photo={flowersCard} sizes="(max-width: 700px) 50vw, 25vw" /><div><h3>Everyday flowers</h3><span>Something for your home or a friend. <Arrow /></span></div></Link></div></section>
    <section className="public-wedding-story public-wrap" id="weddings"><div className="public-story-heading"><Intro label="THE WEDDING COLLECTION" title={<>Entirely yours.<br /><em>From the first stem.</em></>}>Your venue, your season, your way of celebrating. Flowers that bring it all together.</Intro></div><div className="public-wedding-mosaic"><SitePhotoFrame className="public-mosaic-main" photo={collectionLarge} sizes="(max-width: 700px) 100vw, 55vw" /><SitePhotoFrame className="public-mosaic-detail" photo={collectionDetail} sizes="(max-width: 700px) 50vw, 29vw" /><SitePhotoFrame className="public-mosaic-personal" photo={collectionFramed} sizes="(max-width: 700px) 50vw, 24vw" /></div></section>
    <section className="public-studio-story public-split" id="studio"><div className="public-process-photos"><SitePhotoFrame photo={studioPhoto} caption="Inside our studio" sizes="(max-width: 700px) 75vw, 38vw" /><SitePhotoFrame photo={floristPhoto} caption="Meet the florists" sizes="(max-width: 700px) 45vw, 22vw" /></div><div className="public-section-copy"><Intro label="MEET THE FLORISTS & STUDIO" title={<>From our hands,<br /><em>to your moments.</em></>} /><Copy paragraphs={STUDIO_STORY} /><TextLink href="/our-studio">A little look inside Bramble &amp; Petal</TextLink></div></section>
    <section className="public-client-section" id="client-studio"><div className="public-client-frame" aria-label="Client Studio introduction"><div className="public-browser-bar"><span /><span /><span /><small>BRAMBLE &amp; PETAL · CLIENT STUDIO</small></div><div className="public-client-preview"><Image src="/assets/brand-logo.png" width={160} height={110} alt="Bramble & Petal Florist Studio" /><p className="public-kicker">A SPACE FOR YOUR IDEAS</p><h3>Your flowers.<br /><em>Your story.</em></h3><p>Consultation · Design choices · Agreed pricing</p><Link href="/client">Open your private invitation <Arrow /></Link><small>For clients with an invitation from the studio.</small></div></div><div className="public-section-copy"><Intro label="PLAN SOMETHING PERSONAL" title={<>Introducing the<br />Bramble &amp; Petal<br /><em>Client Studio.</em></>} /><Copy paragraphs={CLIENT_STUDIO} /><ConsultationCTA /></div></section>
    <ClientReviews initialReviews={reviews} />
    <section className="public-enquire public-wrap" id="enquire"><div><Intro label="LET’S BEGIN" title={<>Tell us what<br />you’re planning.</>}>A date, a place, a favourite flower. Share what you know; we’ll explore the rest together.</Intro><a className="public-email" href={`mailto:${EMAIL}`}>{EMAIL}</a><br /><a className="public-email" href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a></div><EnquiryForm /></section>
  </PublicPage>;
}
