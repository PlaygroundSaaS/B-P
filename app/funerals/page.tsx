import { pageMetadata } from '@/lib/site-seo';
import ServicePage, { type ServiceContent } from '../public/service-page';
import { loadSitePhotos } from '@/lib/site-photos-server';
export const metadata = pageMetadata('/funerals');
// Photos are chosen in the Studio; saving there refreshes this page straight away.
export const revalidate = 300;
const content: ServiceContent = {
  label: 'FUNERAL FLOWERS · SOUTHAMPTON, NEW FOREST & HAMPSHIRE',
  title: 'Farewell flowers.',
  subheading: 'Consultation process',
  description: [
    'Choosing flowers to say goodbye to someone special can be an emotional experience. I’d love to make that part a little easier for you.',
    'Once you enquire, you’re welcome to visit my studio for a quiet, one-to-one consultation. I’ll put the kettle on, offer you a cup of tea or coffee, and give you the time and space to talk through your thoughts.',
    'You can bring along photographs, favourite flowers, colours or any little ideas that remind you of the person you’re remembering. And if you’re not quite sure where to start, that’s absolutely okay too. I’ll gently guide you through the options and together we’ll create something personal, thoughtful and full of meaning.',
  ],
  closing: 'We’re here to help.',
  sectionsTitle: 'What we offer',
  sections: [
    { title: 'Something meaningful.', text: 'A favourite flower, a familiar colour or a tribute with personal significance. Share what matters to you; we can guide the choices from there.' },
    { title: 'The right shape and scale.', text: 'Speak with us about sprays, wreaths, hearts, posies or bespoke tributes. We’ll discuss suitable flowers, the size of the arrangement and your budget.' },
    { title: 'The details, taken care of.', text: 'Let us know the service date and delivery location. We’ll confirm timing and any arrangements needed with the venue or funeral director.' },
  ],
};
export default async function Page() {
  const photos = await loadSitePhotos();
  return <ServicePage content={content} photos={photos['funerals-page']} path='/funerals' />;
}
