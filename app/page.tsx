import Hero from '@/components/Hero';
import Highlights from '@/components/Highlights';
import LocationSection from '@/components/LocationSection';
import StaySection from '@/components/StaySection';
import SelfCheckIn from '@/components/SelfCheckIn';
import Gallery from '@/components/Gallery';
import AreaGuide from '@/components/AreaGuide';
import Policies from '@/components/Policies';
import BookingCta from '@/components/BookingCta';
import PageLinks from '@/components/PageLinks';
import { cabins } from '@/lib/site';

export default function Home() {
    return (
        <main>
            <Hero />
            <Highlights />
            <LocationSection />
            <StaySection stay={cabins} tone="warm" moreHref="/cabins/" moreLabel="Compare the four cabin types" />
            <SelfCheckIn />
            <Gallery />
            <AreaGuide />
            <PageLinks />
            <Policies />
            <BookingCta />
        </main>
    );
}
