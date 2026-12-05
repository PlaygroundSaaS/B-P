import { pageMetadata } from '@/lib/site-seo';
import { loadSitePhotos } from '@/lib/site-photos-server';
import { presentPhotos } from '@/lib/site-photos';
import { Breadcrumbs } from '../public/seo';
import { PublicPage } from '../public/components';
import PhotoGallery from '../wedding-gallery';
export const metadata = pageMetadata('/gallery');
// Photos are chosen in the Studio's Website photos (Gallery); saving there refreshes this page straight away.
export const revalidate = 300;
// The homepage "Discover our work" button opens this page.
export default async function Page() {
  const photos = presentPhotos((await loadSitePhotos()).gallery);
  return <PublicPage><Breadcrumbs path="/gallery" /><section className="public-wrap public-gallery-page" id="gallery"><div className="public-gallery-heading"><h1><span className="public-kicker">GALLERY · SOUTHAMPTON &amp; NEW FOREST FLORIST</span>Our work.</h1><p className="public-copy">Weddings, farewells, celebrations and everyday flowers from our Southampton studio. Tap any photo to see it larger.</p></div>{photos.length > 0 ? <PhotoGallery images={photos} label="Bramble & Petal gallery" layout="masonry" /> : <p className="public-copy">New photos are on their way.</p>}</section></PublicPage>;
}
