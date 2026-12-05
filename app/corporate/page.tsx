import { pageMetadata } from '@/lib/site-seo';
import ServicePage, { type ServiceContent } from '../public/service-page';
import { loadSitePhotos } from '@/lib/site-photos-server';
export const metadata = pageMetadata('/corporate');
// Photos are chosen in the Studio; saving there refreshes this page straight away.
export const revalidate = 300;
const content: ServiceContent = {
  label: 'BUSINESS & EVENT FLOWERS · SOUTHAMPTON, NEW FOREST & HAMPSHIRE',
  title: 'Corporate and event flowers.',
  subheading: 'Flower consultation',
  description: [
    'Every business has its own character, and when your customers walk through your doors, you want them to experience a space that reflects your vision, your values and everything you’ve worked hard to build. Thoughtful floral arrangements can help bring that feeling to life, adding warmth, personality and a welcoming touch to the spaces where people come together.',
    'Whether it’s regular flowers for your reception, thoughtful arrangements for a restaurant or shop, or flowers for a special event, I take the time to understand your business, your style and what matters to you. I love building relationships with other local businesses and creating something that feels like a natural part of what you’ve worked so hard to build.',
  ],
  closing: 'Let’s talk about your space.',
  sectionsTitle: 'The process',
  sections: [
    { title: 'Let’s start with a conversation.', text: 'Whether you have a clear idea in mind or are just exploring possibilities, I’d love to hear about your business. Get in touch and tell me a little about your space, what you’re looking for and how you’d like flowers to complement it.' },
    { title: 'Let’s bring your vision to life.', text: 'Whether over the phone or at the Bramble & Petal studio, we’ll talk through your style, budget and requirements, whether that’s regular arrangements, seasonal displays, flowers for tables or something special for an event. Where helpful, I’m always happy to arrange a visit to your premises so I can get a feel for the space.' },
    { title: 'A little something to look forward to.', text: 'Once we’ve agreed on the details, I’ll take care of the flowers. Working with the seasons and sourcing blooms thoughtfully, I’ll create arrangements that complement your business and bring a little more life to your surroundings.' },
    { title: 'Growing together.', text: 'For ongoing arrangements, we’ll find a schedule that works for you and your business. I love building relationships with other independent businesses and hope to become a small part of what makes your space feel special.' },
  ],
  list: { title: 'What we can offer for a regular client.', items: [
    'Weekly or fortnightly fresh flowers.',
    'Monthly seasonal displays.',
    'Flowers for shop windows and reception areas.',
    'Restaurant and café table arrangements.',
    'Corporate events and special occasions.',
    'Dried wreaths and seasonal decorative pieces.',
  ] },
};
export default async function Page() {
  const photos = await loadSitePhotos();
  return <ServicePage content={content} photos={photos['corporate-page']} path='/corporate' />;
}
