import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BOOKING_URL, SITE_URL, about, cabinTypes, contact } from '@/lib/site';

const display = Fraunces({
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-display',
    axes: ['SOFT', 'WONK', 'opsz'],
});

const sans = Inter({
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-sans',
});

export const metadata: Metadata = {
    metadataBase: new URL('https://www.wmcottage.com'),
    title: 'White Mountain Cottages | Where to Stay in North Conway, NH',
    description:
        'A place to stay in North Conway, NH: ten self check-in cottages with kitchenettes and private baths on White Mountain Highway, near the village and Conway.',
    alternates: { canonical: '/' },
    robots: { index: true, follow: true },
    keywords:
        'White Mountain Cottages, hotels in North Conway, where to stay North Conway, place to stay Conway NH, North Conway rentals, NH vacation rentals, self check-in North Conway, skiing accommodations, mountain cabins, North Conway cabin rentals, New Hampshire lodging',
    openGraph: {
        title: 'White Mountain Cottages | Where to Stay in North Conway, NH',
        description:
            'Self check-in cottages in the heart of North Conway, NH. A place to stay near the village, Cranmore and the outlets.',
        url: 'https://www.wmcottage.com/',
        type: 'website',
        locale: 'en_US',
        siteName: 'White Mountain Cottages',
        images: [
            {
                url: '/booking-images/cottage-06.jpg',
                width: 1134,
                height: 900,
                alt: 'Two of the red cabins at White Mountain Cottages, each with its own covered porch',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'White Mountain Cottages | North Conway, NH',
        description:
            'Cozy self check-in cabins in the heart of North Conway.',
        images: ['/booking-images/cottage-06.jpg'],
    },
    icons: {
        icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    },
    verification: {
        google: 'cbV5YTVPP_jYSL3QfzItBxOq6cqKmObx8HvZ5PcMPek',
    },
};

export const viewport: Viewport = {
    themeColor: '#1f3a2e',
    width: 'device-width',
    initialScale: 1,
};

/** Helps search engines show the address, phone and check-in times directly. */
const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    '@id': 'https://www.wmcottage.com/#lodging',
    name: contact.name,
    description: about,
    url: `${SITE_URL}/`,
    telephone: contact.phone,
    email: contact.email,
    image: [
        'https://www.wmcottage.com/booking-images/cottage-06.jpg',
        'https://www.wmcottage.com/booking-images/cottage-23.jpg',
    ],
    address: {
        '@type': 'PostalAddress',
        streetAddress: contact.street,
        addressLocality: contact.city,
        addressRegion: contact.state,
        postalCode: contact.zip,
        addressCountry: 'US',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 44.0471918, longitude: -71.1241986 },
    hasMap: 'https://www.google.com/maps?cid=7271288337330945284',
    sameAs: [
        'https://www.tripadvisor.com/Hotel_Review-g46186-d28664726-Reviews-White_Mountain_Cottages-North_Conway_Conway_New_Hampshire.html',
        'https://www.booking.com/hotel/us/white-mountain-cottages.html',
        'https://www.expedia.com/North-Conway-Hotels-White-Mountain-Cottages.h109029111.Hotel-Information',
        'https://www.hotels.com/ho3489931552',
    ],
    numberOfRooms: 10,
    // No prices live in the site itself (rates vary by date on the booking page).
    priceRange: '$$',
    containsPlace: cabinTypes.map((cabin) => ({
        '@type': 'Accommodation',
        '@id': `${SITE_URL}/cabins/#${cabin.id}`,
        name: cabin.name,
        description: cabin.summary,
        url: `${SITE_URL}/cabins/#${cabin.id}`,
        image: `${SITE_URL}${cabin.images[0].src}`,
        occupancy: { '@type': 'QuantitativeValue', maxValue: cabin.sleeps, unitCode: 'C62' },
        amenityFeature: ['Kitchenette', 'Private bathroom', 'Private entrance', 'Free WiFi', 'Cable TV', 'Heating'].map(
            (name) => ({ '@type': 'LocationFeatureSpecification', name, value: true }),
        ),
        smokingAllowed: false,
    })),
    areaServed: ['North Conway', 'Conway', 'Mount Washington Valley', 'White Mountains'],
    checkinTime: '16:00',
    checkoutTime: '11:00',
    petsAllowed: false,
    smokingAllowed: false,
    amenityFeature: [
        { '@type': 'LocationFeatureSpecification', name: 'Self check-in', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Free WiFi', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Cable TV', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Heating', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Private entrance', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Ample parking', value: true },
    ],
    potentialAction: {
        '@type': 'ReserveAction',
        target: {
            '@type': 'EntryPoint',
            urlTemplate: BOOKING_URL,
        },
    },
};

/**
 * Real, on-page FAQ content only — every answer below is drawn straight from
 * the copy already shown in the Self Check-In and Policies sections
 * (lib/site.ts `checkIn` and `policies`), nothing invented for the schema.
 */
const faqStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/#faq`,
    mainEntity: [
        {
            '@type': 'Question',
            name: 'What time is check-in at White Mountain Cottages?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Check-in is self check-in from 4:00 PM, every stay. There is no front desk to wait on — your arrival details come through before you arrive, so you let yourself in whenever you actually get there.',
            },
        },
        {
            '@type': 'Question',
            name: 'What time is check-out?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Check-out is by 11:00 AM. Just pull the door shut behind you.',
            },
        },
        {
            '@type': 'Question',
            name: 'Is there a front desk or lobby?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'No. Every cabin has its own private entrance and porch, and check-in is self-service, so there is no front desk or lobby to go through.',
            },
        },
        {
            '@type': 'Question',
            name: 'Is there a minimum age to book?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Guests must be at least 21 years of age to make a reservation and to check in.',
            },
        },
        {
            '@type': 'Question',
            name: 'Can I smoke inside the cabins?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'No, smoking is not allowed inside any of the cabins.',
            },
        },
        {
            '@type': 'Question',
            name: 'Do the cabins have a kitchen?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Each of the ten cabins has a kitchenette and a private bathroom. Three cabins have two bedrooms and the rest are one-room cabins.',
            },
        },
    ],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${display.variable} ${sans.variable}`}>
            <body>
                <a
                    href="#main"
                    className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]
                               focus:rounded-full focus:bg-spruce focus:px-5 focus:py-3 focus:text-sm
                               focus:font-semibold focus:text-white"
                >
                    Skip to content
                </a>
                <Header />
                <div id="main">{children}</div>
                <Footer />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
                />
            </body>
        </html>
    );
}
