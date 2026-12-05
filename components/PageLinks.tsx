import Link from 'next/link';
import { pages, type PagePath } from '@/lib/site';
import { IconArrowRight } from '@/components/Icons';

interface PageLinksProps {
    title?: string;
    /** Leave the page you're on out of the list. */
    exclude?: PagePath;
    tone?: 'light' | 'warm';
}

/** Cards linking the standalone pages to each other and from the homepage. */
export default function PageLinks({
    title = 'Plan your stay',
    exclude,
    tone = 'light',
}: PageLinksProps) {
    const items = pages.filter((page) => page.href !== exclude);

    return (
        <section
            aria-labelledby="plan-your-stay"
            className={`px-5 py-16 sm:px-6 md:py-20 ${tone === 'warm' ? 'bg-birch-100' : 'bg-birch-50'}`}
        >
            <div className="container">
                <h2 id="plan-your-stay" className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold text-ink">
                    {title}
                </h2>
                <ul
                    className={`mt-8 grid gap-5 sm:grid-cols-2 ${
                        items.length > 3 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
                    }`}
                >
                    {items.map((page) => (
                        <li key={page.href}>
                            <Link
                                href={page.href}
                                className="group flex h-full flex-col rounded-3xl border border-ink/10 bg-white/60 p-6
                                           shadow-card transition-all duration-300 ease-smooth hover:-translate-y-0.5
                                           hover:border-barn/30 hover:shadow-lift"
                            >
                                <span className="font-display text-xl font-semibold text-ink group-hover:text-barn">
                                    {page.label}
                                </span>
                                <span className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">
                                    {page.blurb}
                                </span>
                                <span className="eyebrow mt-5 flex items-center gap-1.5 text-barn">
                                    Read more
                                    <IconArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
