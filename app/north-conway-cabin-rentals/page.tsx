import Link from 'next/link';
import Image from 'next/image';
import BookingCta from '@/components/BookingCta';
import PageHero from '@/components/PageHero';
import PageLinks from '@/components/PageLinks';
import { ProseSection } from '@/components/Prose';
import { BOOKING_URL, contact } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

const path = '/north-conway-cabin-rentals/';

export const metadata = pageMetadata({
    path,
    title: 'North Conway Cabin Rentals | White Mountain Cottages',
    description:
        'Cabin rentals in North Conway, NH: ten self check-in cabins with kitchenettes and private baths on White Mountain Highway, near the village and Cranmore.',
    image: {
        src: '/booking-images/cottage-06.jpg',
        width: 1134,
        height: 900,
        alt: 'Two of the red cabins at White Mountain Cottages, each with its own covered porch',
    },
});

export default function NorthConwayCabinRentalsPage() {
    return (
        <main>
            <PageHero
                eyebrow="Cabin rentals · North Conway, NH"
                title="Cabin rentals in North Conway, NH"
                lede="Ten red cabins on White Mountain Highway, North Conway’s main street, with your own porch, your own front door and self check-in from 4:00 PM."
                image={{
                    src: '/booking-images/cottage-06.jpg',
                    alt: 'Two red cabins side by side, each with its own covered porch',
                }}
                crumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'North Conway Cabin Rentals', path },
                ]}
            />

            <ProseSection
                eyebrow="Why a cabin"
                title="A cabin of your own, in the village"
                aside={
                    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-birch-200 shadow-lift">
                        <Image
                            src="/booking-images/cottage-24.jpg"
                            alt="Cabin eight framed by the pines"
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 40vw"
                            quality={80}
                        />
                    </div>
                }
            >
                <p>
                    A lot of North Conway lodging is either a hotel room off a long corridor or a rental
                    house a long drive up a dirt road. White Mountain Cottages sits in between: ten small
                    cabins on one property at {contact.street}, right on the road that runs through the
                    village. You get the privacy of your own cabin, and you can still walk to dinner.
                </p>
                <p>
                    Every cabin has a private entrance and porch, a kitchenette, a private bathroom, free
                    Wi-Fi, cable TV and heat. Parking is a few steps from your door, which matters more than
                    it sounds when you are unloading skis, boots and groceries at the end of a long drive.
                </p>
            </ProseSection>

            <ProseSection eyebrow="The cabins" title="Cabins for two, and cabins for four" tone="warm">
                <p>
                    There are seven single-room cabins and three two-bedroom cabins. On the booking page
                    they are listed as four types: the <Link href="/cabins/#queen-cabin">Queen Cabin</Link>{' '}
                    and <Link href="/cabins/#king-cabin">King Cabin</Link> sleep up to two, and the{' '}
                    <Link href="/cabins/#family-cabin">Family Cabin</Link> and{' '}
                    <Link href="/cabins/#twin-family-cabin">Twin Family Cabin</Link> sleep up to four.
                    Groups often book several cabins at once, so everyone has their own space but stays
                    together.
                </p>
                <p>
                    The <Link href="/cabins/">cabins page</Link> goes through each type, with photos and
                    what every cabin includes.
                </p>
            </ProseSection>

            <ProseSection eyebrow="Arriving" title="Self check-in, so you arrive on your schedule">
                <p>
                    There is no front desk and no lobby. Your arrival details reach you before your stay,
                    and check-in opens at 4:00 PM, so it doesn’t matter whether you roll in mid-afternoon,
                    after the lifts close, or late on a Friday night after the drive up from Boston or
                    New York. Check-out is by 11:00 AM; just pull the door shut behind you.
                </p>
                <p>
                    Guests need to be at least 21 to book and to check in, and the cabins are
                    non-smoking.
                </p>
            </ProseSection>

            <ProseSection eyebrow="Location" title="What’s close by" tone="warm">
                <p>
                    Being on White Mountain Highway (Route 16) puts most of the Mount Washington Valley
                    within a short drive. Approximate drive times from the cabins, without traffic:
                </p>
                <ul>
                    <li>North Conway village shops and restaurants: just up the road, walkable</li>
                    <li>Cranmore Mountain Resort: about 5 minutes</li>
                    <li>Settlers Green outlets: about 5 minutes</li>
                    <li>Echo Lake State Park and Cathedral Ledge: about 10 minutes</li>
                    <li>Story Land in Glen: about 15 minutes</li>
                    <li>Attitash: about 20 minutes</li>
                    <li>Mount Washington Auto Road: about 35 minutes</li>
                </ul>
                <p>
                    Route 16 through North Conway gets busy on summer weekends, foliage weekends and
                    holiday Saturdays, so allow extra time then. There’s more detail, including the
                    Kancamagus Highway and the Saco River, on our{' '}
                    <Link href="/things-to-do/">things to do near North Conway</Link> page.
                </p>
            </ProseSection>

            <ProseSection eyebrow="Seasons" title="A good base in any season">
                <p>
                    In winter the cabins make an easy ski base, close to Cranmore in town and within a
                    reasonable drive of Attitash, Black Mountain and Wildcat. Summer brings swimming at Echo
                    Lake, paddling on the Saco, Story Land for families, and hiking in the national forest.
                    Autumn is foliage season, when the Kancamagus Highway and the notches draw visitors from
                    all over, and the outlets are open all year round. New Hampshire has no sales tax, which
                    is part of the outlets’ appeal.
                </p>
                <p>
                    When you’re ready, <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">check
                    live availability and rates</a>, or call us at{' '}
                    <a href={contact.phoneHref}>{contact.phone}</a>. If you’re comparing towns, our page on{' '}
                    <Link href="/conway-nh-cottages/">cottages in Conway, NH</Link> explains how North
                    Conway and Conway fit together.
                </p>
            </ProseSection>

            <PageLinks title="Keep planning" exclude={path} tone="warm" />
            <BookingCta />
        </main>
    );
}
