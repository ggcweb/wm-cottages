import Link from 'next/link';
import Image from 'next/image';
import BookingCta from '@/components/BookingCta';
import PageHero from '@/components/PageHero';
import PageLinks from '@/components/PageLinks';
import { ProseSection } from '@/components/Prose';
import { BOOKING_URL, contact } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

const path = '/conway-nh-cottages/';

export const metadata = pageMetadata({
    path,
    title: 'North Conway Cottage Rentals | White Mountain Cottages',
    description:
        'North Conway cottage rentals in the town of Conway, NH: ten self check-in cabins in North Conway village with kitchenettes, private baths and porches. Book direct.',
    image: {
        src: '/booking-images/cottage-21.jpg',
        width: 1200,
        height: 900,
        alt: 'A red clapboard cabin with a white porch at White Mountain Cottages',
    },
});

export default function ConwayNhCottagesPage() {
    return (
        <main>
            <PageHero
                eyebrow="Cottages · Conway, New Hampshire"
                title="North Conway Cottage Rentals"
                lede="White Mountain Cottages is in North Conway, a village within the town of Conway: ten cottage rentals with kitchenettes, private bathrooms and self check-in."
                image={{
                    src: '/booking-images/cottage-21.jpg',
                    alt: 'Cabin two in red clapboard with a white porch and hostas in bloom',
                }}
                crumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Conway NH Cottages', path },
                ]}
            />

            <ProseSection eyebrow="Conway or North Conway?" title="Two names, one town">
                <p>
                    Searching for North Conway cottage rentals or a place to stay in Conway, NH? It helps to
                    know how the area is laid out. Conway is the town; North Conway and Conway village are
                    two of the villages inside it, a few miles apart along Route 16. North Conway is where
                    most of the shops, restaurants and the outlets are, with Cranmore ski area on the edge of
                    the village. Conway village, to the south, is where the Kancamagus Highway begins.
                </p>
                <p>
                    Our cottage rentals are at {contact.street} in North Conway, so you’re in the town of
                    Conway and about ten minutes’ drive from Conway village, but within walking distance of
                    the North Conway village shops and restaurants.
                </p>
            </ProseSection>

            <ProseSection
                eyebrow="The cottages"
                title="What you get"
                tone="warm"
                aside={
                    <div className="grid grid-cols-2 gap-3">
                        <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-birch-200 shadow-card">
                            <Image
                                src="/booking-images/cottage-14.jpg"
                                alt="Cabin kitchenette with a microwave, sink, coffee maker and TV"
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 50vw, 20vw"
                                quality={80}
                            />
                        </div>
                        <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-birch-200 shadow-card">
                            <Image
                                src="/booking-images/cottage-03.jpg"
                                alt="Cabin bathroom with green wainscoting and a tiled surround"
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 50vw, 20vw"
                                quality={80}
                            />
                        </div>
                    </div>
                }
            >
                <p>
                    The name says cottages; on the property we call them cabins. There are ten of them:
                    seven single-room cabins and three with two bedrooms. Each one has:
                </p>
                <ul>
                    <li>a kitchenette, handy for breakfast, packed lunches and late snacks</li>
                    <li>a private bathroom</li>
                    <li>a private entrance and its own porch</li>
                    <li>free Wi-Fi, cable TV and heat</li>
                    <li>parking a few steps from the door</li>
                </ul>
                <p>
                    Cabin types are the Queen Cabin and King Cabin, which sleep up to two, and the Family
                    Cabin and Twin Family Cabin, which sleep up to four. See{' '}
                    <Link href="/cabins/">the cabins</Link> for photos and details of each.
                </p>
            </ProseSection>

            <ProseSection eyebrow="Getting around" title="From the cottages to the rest of Conway">
                <p>Approximate drive times, without traffic:</p>
                <ul>
                    <li>Settlers Green outlets: about 5 minutes</li>
                    <li>Cranmore Mountain Resort: about 5 minutes</li>
                    <li>Conway village and the start of the Kancamagus Highway: about 10 minutes</li>
                    <li>Echo Lake State Park and Cathedral Ledge: about 10 minutes</li>
                    <li>First Bridge on the Saco River: a few minutes</li>
                </ul>
                <p>
                    Route 16 is the main road through the whole town, and it can be slow between North
                    Conway and Conway on busy summer and foliage weekends. For more ideas, including Story
                    Land and the Mount Washington Auto Road, see{' '}
                    <Link href="/things-to-do/">things to do near North Conway</Link>.
                </p>
                <p>
                    Plenty of guests park when they arrive and walk up to North Conway village for dinner.
                    For trailheads, lakes and the other villages, a car is the practical way around the
                    valley, and none of the main sights are a long drive.
                </p>
                <p>
                    Conway is a four-season town. Winter is ski season, summer brings the lakes and the
                    Saco River, and autumn draws foliage visitors to the Kancamagus. Weekends and holidays
                    fill up first, so if your dates are flexible, a midweek stay usually gives you more
                    choice of cabins.
                </p>
            </ProseSection>

            <ProseSection eyebrow="Staying here" title="How a stay works" tone="warm">
                <p>
                    Every stay is self check-in. You book online, your arrival details arrive ahead of
                    time, and you let yourself in from 4:00 PM. There’s no front desk to reach before it
                    closes. Check-out is by 11:00 AM.
                </p>
                <p>
                    A couple of house rules: guests must be at least 21 to make a reservation and check in,
                    and there is no smoking inside the cabins.
                </p>
                <p>
                    The quickest way to see prices and open dates is the{' '}
                    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                        booking page
                    </a>
                    , which is always up to date. If you have a question first, call{' '}
                    <a href={contact.phoneHref}>{contact.phone}</a> or email{' '}
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>. Looking specifically for a
                    cabin close to North Conway village? Read about our{' '}
                    <Link href="/north-conway-cabin-rentals/">North Conway cabin rentals</Link>.
                </p>
            </ProseSection>

            <PageLinks title="Keep planning" exclude={path} />
            <BookingCta />
        </main>
    );
}
