import Link from 'next/link';
import BookingCta from '@/components/BookingCta';
import PageHero from '@/components/PageHero';
import PageLinks from '@/components/PageLinks';
import { ProseSection } from '@/components/Prose';
import { IconArrowUpRight } from '@/components/Icons';
import { contact } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

const path = '/things-to-do/';

export const metadata = pageMetadata({
    path,
    title: 'Things to Do Near North Conway, NH | White Mountain Cottages',
    description:
        'Cranmore, Story Land, Settlers Green, Echo Lake, Cathedral Ledge, the Kancamagus Highway, the Auto Road and the Saco River, with drive times from our cabins.',
    image: {
        src: '/booking-images/cottage-24.jpg',
        width: 1200,
        height: 900,
        alt: 'A cabin at White Mountain Cottages framed by pines in North Conway',
    },
});

interface Spot {
    id: string;
    name: string;
    drive: string;
    url?: string;
    body: string[];
}

/**
 * Drive times are rounded estimates from 2406 White Mountain Highway without
 * traffic (checked against OpenStreetMap routing, Dec 2026). Keep claims
 * general: hours, prices and seasons change, so link out rather than state them.
 */
const spots: Spot[] = [
    {
        id: 'cranmore',
        name: 'Cranmore Mountain Resort',
        drive: 'About 5 minutes',
        url: 'https://www.cranmore.com',
        body: [
            'Cranmore is the ski area right on the edge of North Conway village, which makes it the easiest mountain to reach from the cabins. It has a reputation as a family-friendly hill and runs night skiing. Outside ski season there are warm-weather activities too; check the resort’s site for what’s running when you visit.',
        ],
    },
    {
        id: 'story-land',
        name: 'Story Land',
        drive: 'About 15 minutes',
        url: 'https://www.storylandnh.com',
        body: [
            'Story Land is a theme park in Glen, just north of North Conway on Route 16, built around rides and attractions for families with younger children. It is open seasonally rather than all year, so check the park’s calendar before planning a day around it.',
        ],
    },
    {
        id: 'settlers-green',
        name: 'Settlers Green outlets',
        drive: 'About 5 minutes',
        url: 'https://www.settlersgreen.com',
        body: [
            'Settlers Green is the big outlet village on Route 16 just south of us, with more than 60 stores. New Hampshire has no sales tax, which is a large part of the draw. It’s also a useful rainy-day plan, and there are restaurants nearby.',
        ],
    },
    {
        id: 'echo-lake-cathedral-ledge',
        name: 'Echo Lake State Park and Cathedral Ledge',
        drive: 'About 10 minutes',
        url: 'https://www.nhstateparks.org/visit/state-parks/echo-lake-state-park',
        body: [
            'Echo Lake is a small lake at the foot of White Horse Ledge, just west of North Conway, with a beach for swimming in summer and an easy path around the water. Right next door, Cathedral Ledge has a road up to the top for a wide view over the valley, and its cliffs are one of the best-known rock-climbing spots in New England.',
            'Diana’s Baths, a series of cascades and pools reached by an easy walk, is on the same side of the valley, also about ten minutes away.',
        ],
    },
    {
        id: 'kancamagus-highway',
        name: 'Kancamagus Highway',
        drive: 'About 10 minutes to the start in Conway',
        body: [
            'The Kancamagus Highway (Route 112) runs about 34 miles from Conway to Lincoln through the White Mountain National Forest, with overlooks, waterfalls and riverside picnic spots along the way. It’s famous for fall foliage but worth the drive in any season. There are no gas stations or shops along the road itself, so fill up before you go, and expect a National Forest day-use fee at many parking areas.',
        ],
    },
    {
        id: 'mount-washington-auto-road',
        name: 'Mount Washington Auto Road',
        drive: 'About 35 minutes',
        url: 'https://mtwashingtonautoroad.com',
        body: [
            'North on Route 16 through Jackson and into Pinkham Notch, the Auto Road climbs about 7.6 miles to the summit of Mount Washington, the highest peak in the Northeast. You can drive it yourself or ride up on a guided tour. The road is open seasonally and summit weather changes fast, so check conditions on the day.',
        ],
    },
    {
        id: 'saco-river',
        name: 'Saco River',
        drive: 'A few minutes',
        body: [
            'The Saco River runs right past North Conway, and in summer it is one of the most popular things to do in the valley: canoeing, kayaking, tubing, or just finding a sandy bank to sit on. Several local outfitters rent boats and run shuttles. First Bridge, off River Road, is the closest access point to the cabins.',
        ],
    },
];

const skiAreas = [
    { name: 'Cranmore', drive: 'About 5 minutes' },
    { name: 'Attitash', drive: 'About 20 minutes' },
    { name: 'Black Mountain', drive: 'About 20 to 25 minutes' },
    { name: 'Wildcat', drive: 'About 35 minutes' },
];

export default function ThingsToDoPage() {
    return (
        <main>
            <PageHero
                eyebrow="The area · Mount Washington Valley"
                title="Things to do near North Conway"
                lede="The places our guests head out to most, with honest drive times from the cabins on White Mountain Highway."
                image={{
                    src: '/booking-images/cottage-24.jpg',
                    alt: 'Cabin eight framed by the pines',
                }}
                crumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Things to Do', path },
                ]}
            />

            <ProseSection eyebrow="Getting around" title="Close to almost everything">
                <p>
                    White Mountain Cottages is at {contact.street} in North Conway, on Route 16. That puts
                    the village, Cranmore and the outlets a few minutes away, and most of the Mount
                    Washington Valley within half an hour. The drive times below are rounded estimates
                    without traffic. Route 16 gets slow on summer weekends, foliage weekends and holiday
                    Saturdays, so give yourself extra time then.
                </p>
                <p>
                    Opening hours, seasons and prices change from year to year, so we link to each
                    attraction’s own website where there is one. Check there before you go.
                </p>
            </ProseSection>

            <section className="bg-birch-100 px-5 py-16 sm:px-6 md:py-24">
                <div className="container">
                    <div className="grid gap-6 md:grid-cols-2">
                        {spots.map((spot) => (
                            <article
                                key={spot.id}
                                id={spot.id}
                                className="flex flex-col rounded-3xl border border-ink/10 bg-birch-50 p-7 shadow-card md:p-8"
                            >
                                <p className="eyebrow text-barn">{spot.drive}</p>
                                <h2 className="mt-3 font-display text-2xl font-semibold text-ink md:text-[1.75rem]">
                                    {spot.name}
                                </h2>
                                <div className="mt-4 flex-1 space-y-4 text-base leading-relaxed text-ink-soft">
                                    {spot.body.map((paragraph) => (
                                        <p key={paragraph}>{paragraph}</p>
                                    ))}
                                </div>
                                {spot.url && (
                                    <a
                                        href={spot.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="eyebrow mt-6 inline-flex items-center gap-1.5 text-spruce hover:text-barn"
                                    >
                                        Official website
                                        <IconArrowUpRight className="h-3.5 w-3.5" />
                                    </a>
                                )}
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <ProseSection
                eyebrow="Winter"
                title="Ski areas within reach"
                aside={
                    <table className="w-full overflow-hidden rounded-3xl border border-ink/10 bg-white/60 text-left text-sm shadow-card">
                        <caption className="sr-only">Approximate drive times from the cabins to local ski areas</caption>
                        <thead>
                            <tr className="border-b border-ink/10">
                                <th scope="col" className="eyebrow px-5 py-4 text-ink-muted">Ski area</th>
                                <th scope="col" className="eyebrow px-5 py-4 text-ink-muted">Drive</th>
                            </tr>
                        </thead>
                        <tbody>
                            {skiAreas.map((area) => (
                                <tr key={area.name} className="border-b border-ink/5 last:border-0">
                                    <th scope="row" className="px-5 py-3.5 font-semibold text-ink">{area.name}</th>
                                    <td className="px-5 py-3.5 text-ink-soft">{area.drive}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                }
            >
                <p>
                    Four ski areas are within easy reach. Cranmore is in town; Attitash is west along
                    Route 302 in Bartlett; Black Mountain is up in Jackson; and Wildcat sits across from
                    Mount Washington in Pinkham Notch. Self check-in from 4:00 PM means you can ski the
                    day you drive up and let yourself in afterwards.
                </p>
                <p>
                    Every cabin has a kitchenette, so breakfast before the lifts open doesn’t need a
                    restaurant. See <Link href="/cabins/">the cabins</Link> to choose one that fits your
                    group.
                </p>
            </ProseSection>

            <ProseSection eyebrow="Your base" title="Coming back to the cabins" tone="warm">
                <p>
                    After a day out, North Conway village is just up the road for dinner, and your own
                    porch is waiting when you get back. Read more about{' '}
                    <Link href="/north-conway-cabin-rentals/">our North Conway cabin rentals</Link>, or
                    how the cabins fit into the wider town on our{' '}
                    <Link href="/conway-nh-cottages/">Conway, NH cottages</Link> page.
                </p>
            </ProseSection>

            <PageLinks title="Keep planning" exclude={path} />
            <BookingCta />
        </main>
    );
}
