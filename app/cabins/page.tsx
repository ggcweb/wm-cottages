import Image from 'next/image';
import Link from 'next/link';
import BookingCta from '@/components/BookingCta';
import PageHero from '@/components/PageHero';
import PageLinks from '@/components/PageLinks';
import { ProseSection } from '@/components/Prose';
import { IconArrowRight, IconCheck, IconGroup } from '@/components/Icons';
import { BOOKING_URL, cabinTypes, contact, everyCabin, policies } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

const path = '/cabins/';

export const metadata = pageMetadata({
    path,
    title: 'Cabins in North Conway, NH | White Mountain Cottages',
    description:
        'Queen, King, Family and Twin Family cabins in North Conway, NH. Every cabin has a kitchenette, private bath, its own porch and self check-in.',
    image: {
        src: '/booking-images/cottage-23.jpg',
        width: 1200,
        height: 900,
        alt: 'Cabin eight at White Mountain Cottages, with window boxes and a white painted porch',
    },
});

export default function CabinsPage() {
    return (
        <main>
            <PageHero
                eyebrow="The cabins · North Conway, NH"
                title="The cabins at White Mountain Cottages"
                lede="Ten cabins on White Mountain Highway in North Conway, in four types: two for couples, two for families and small groups. Every one has a kitchenette, a private bathroom and its own front door."
                image={{
                    src: '/booking-images/cottage-23.jpg',
                    alt: 'Cabin eight with window boxes and a white painted porch',
                }}
                crumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'The Cabins', path },
                ]}
            />

            <ProseSection
                eyebrow="Choosing a cabin"
                title="Four cabin types, one simple set-up"
                aside={
                    <div className="rounded-3xl border border-ink/10 bg-white/60 p-7 shadow-card">
                        <h3 className="eyebrow text-ink-muted">In every cabin</h3>
                        <ul className="mt-5 space-y-3">
                            {everyCabin.map((item) => (
                                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                                    <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-spruce-light" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <h3 className="eyebrow mt-8 text-ink-muted">Jump to</h3>
                        <ul className="mt-4 flex flex-wrap gap-2">
                            {cabinTypes.map((cabin) => (
                                <li key={cabin.id}>
                                    <a
                                        href={`#${cabin.id}`}
                                        className="inline-flex rounded-full border border-ink/15 px-3.5 py-1.5 text-sm text-ink-soft transition-colors hover:border-barn/40 hover:text-barn"
                                    >
                                        {cabin.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                }
            >
                <p>
                    White Mountain Cottages is a small property of ten cabins: seven single-room cabins
                    and three with two bedrooms. On the booking page they are sold as four types. The
                    Queen Cabin and the King Cabin each sleep up to two people. The Family Cabin and the
                    Twin Family Cabin each sleep up to four.
                </p>
                <p>
                    Whichever you pick, the basics are the same. Each cabin stands on its own with a
                    private entrance and porch, a kitchenette, a private bathroom, free Wi-Fi, cable TV
                    and heat. There is no front desk: every stay is self check-in, with your arrival
                    details sent ahead of time, so you can let yourself in any time from 4:00 PM.
                </p>
                <p>
                    Rates change with the date and the season, and availability moves quickly on ski
                    weekends, holidays and foliage season. The{' '}
                    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                        booking page
                    </a>{' '}
                    always shows the live price and which cabin types are open for your dates.
                </p>
            </ProseSection>

            {cabinTypes.map((cabin, i) => (
                <section
                    key={cabin.id}
                    id={cabin.id}
                    aria-labelledby={`${cabin.id}-title`}
                    className={`px-5 py-16 sm:px-6 md:py-24 ${i % 2 === 0 ? 'bg-birch-100' : 'bg-birch-50'}`}
                >
                    <div className="container grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                        <div className={`grid grid-cols-2 gap-3 lg:col-span-7 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                            {cabin.images.map((image) => (
                                <div
                                    key={image.src}
                                    className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-birch-200 shadow-card"
                                >
                                    <Image
                                        src={image.src}
                                        alt={image.alt}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 1024px) 50vw, 30vw"
                                        quality={80}
                                    />
                                </div>
                            ))}
                        </div>

                        <div className={`lg:col-span-5 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                            <p className="eyebrow flex items-center gap-2 text-barn">
                                <IconGroup className="h-4 w-4" />
                                Sleeps up to {cabin.sleeps}
                            </p>
                            <h2
                                id={`${cabin.id}-title`}
                                className="mt-4 text-[clamp(2rem,4vw,3rem)] font-semibold text-ink"
                            >
                                {cabin.name}
                            </h2>
                            <p className="mt-2 font-display text-lg italic text-ink-muted">{cabin.summary}</p>
                            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-soft">
                                {cabin.body.map((paragraph) => (
                                    <p key={paragraph}>{paragraph}</p>
                                ))}
                            </div>
                            <a
                                href={BOOKING_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary group mt-8"
                            >
                                Check dates for the {cabin.name}
                                <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </a>
                        </div>
                    </div>
                </section>
            ))}

            <ProseSection eyebrow="Good to know" title="Before you book" tone={cabinTypes.length % 2 === 0 ? 'warm' : 'light'}>
                <p>
                    Check-in is from {policies.times[0].value} and check-out is by{' '}
                    {policies.times[1].value}. Guests must be at least 21 to make a reservation and to
                    check in, and there is no smoking inside the cabins. The photos on this page come
                    from around the property, and furnishings vary a little from cabin to cabin.
                </p>
                <p>
                    Travelling with a bigger group? Book several cabins together so everyone has their own
                    space on the same property. For anything the booking page doesn’t answer, call us at{' '}
                    <a href={contact.phoneHref}>{contact.phone}</a> or email{' '}
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>.
                </p>
                <p>
                    The cabins sit right on White Mountain Highway, a short walk from North Conway village
                    and a few minutes from Cranmore and the Settlers Green outlets. See{' '}
                    <Link href="/things-to-do/">things to do nearby</Link> for drive times to the lakes,
                    ski areas and scenic drives, or read more about{' '}
                    <Link href="/north-conway-cabin-rentals/">staying in a North Conway cabin</Link>.
                </p>
            </ProseSection>

            <PageLinks title="Keep planning" exclude={path} />
            <BookingCta />
        </main>
    );
}
