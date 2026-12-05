import { pageMetadata } from '@/lib/site-seo';
import ServicePage, { type ServiceContent } from '../public/service-page';
import WeddingGallery from '../wedding-gallery';
import { loadSitePhotos } from '@/lib/site-photos-server';
import { presentPhotos } from '@/lib/site-photos';
export const metadata = pageMetadata('/weddings');
// Photos and the gallery are chosen in the Studio; saving there refreshes this page straight away.
export const revalidate = 300;
const content: ServiceContent = {
  label: 'WEDDING FLOWERS · SOUTHAMPTON, NEW FOREST & HAMPSHIRE',
  title: 'The wedding collection.',
  subheading: 'Your flower consultation',
  description: [
    'Your wedding flowers should be just as special as the day itself. It all starts with a conversation.',
    'Once you enquire, I’d love to welcome you into my studio for a relaxed one-to-one consultation. On arrival we offer a complimentary drink of your choice before we start. I always suggest bringing along your Pinterest boards, inspiration pictures or any little ideas you’ve been collecting. We want to capture your vision so your flowers are exactly what you imagined.',
    'We’ll spend around an hour getting to know your vision, talking through your venue, colour palettes, favourite flowers and all the little details that will make your day yours. From there, I’ll bring your ideas together and create something thoughtful, personal and full of character.',
  ],
  closing: 'Tell us about your day.',
  sectionsTitle: 'What we offer',
  sections: [
    { title: 'The flowers you carry.', text: 'Bouquets, buttonholes and flower crowns, considered together. We’ll explore your colours, favourite flowers and the details that feel like you.' },
    { title: 'A sense of occasion.', text: 'Ceremony arrangements that work with the architecture of your venue. We’ll consider scale, placement and how flowers can be enjoyed throughout the day.' },
    { title: 'From ceremony to celebration.', text: 'A joined-up plan for your reception flowers, tables and finishing touches. Your proposal brings together the arrangements, setup details and investment before you decide.' },
  ],
};
export default async function Page() {
  const photos = await loadSitePhotos(), gallery = presentPhotos(photos.weddings);
  return <ServicePage content={content} photos={photos['weddings-page']} path='/weddings'>{gallery.length > 0 && <section className="public-wrap public-full-portfolio" id="wedding-gallery"><p className="public-kicker">REAL WEDDINGS, REAL DETAILS</p><h2>A closer look at our work.</h2><WeddingGallery images={gallery}/></section>}</ServicePage>;
}
