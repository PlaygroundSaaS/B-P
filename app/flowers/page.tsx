import { pageMetadata } from '@/lib/site-seo';
import ServicePage, { type ServiceContent } from '../public/service-page';
import { loadSitePhotos } from '@/lib/site-photos-server';
export const metadata = pageMetadata('/flowers');
// Photos are chosen in the Studio; saving there refreshes this page straight away.
export const revalidate = 300;
const content: ServiceContent = {
  label: 'BOUQUETS & REGULAR FLOWERS · SOUTHAMPTON & THE NEW FOREST',
  title: 'Everyday seasonal flowers.',
  subheading: 'Flower consultation',
  description: [
    'Not every bunch of flowers needs a reason. Sometimes you simply need some colour on your windowsill. Birthdays, thank-you flowers and a small table arrangement for your dining room can make anyone smile.',
    'Ordering is simple. Get in touch via phone or enquire through the website and tell us a little about what you have in mind. We’d suggest a phone call if you’re wanting a same-day delivery, as sometimes we are away from the studio delivering flowers to other customers.',
    'You can share your favourite colours, flowers or general style, and we will take care of the rest. If you’re happy to leave the creative choices to us, even better! I’ll select the best seasonal flowers available and put together something unique.',
    'Every bunch is made to order so you get the best quality flowers.',
  ],
  closing: 'A little joy starts here.',
  sectionsTitle: 'What we offer',
  sections: [
    { title: 'Made for the person.', text: 'Tell us your preferred colours, occasion and budget. We’ll confirm what is in season and create an arrangement around your brief.' },
    { title: 'Something to look forward to.', text: 'For home or work, ask us about regular flowers. We’ll agree the frequency, style and delivery arrangements with you before anything is booked.' },
    { title: 'Collection or delivery.', text: 'Include your preferred date and delivery area in your enquiry. We’ll confirm availability, timing and any delivery cost directly.' },
  ],
};
export default async function Page() {
  const photos = await loadSitePhotos();
  return <ServicePage content={content} photos={photos['flowers-page']} path='/flowers' />;
}
