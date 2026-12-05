import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { IconChevronRight, IconPin } from '@/components/Icons';
import { breadcrumbJsonLd, type Crumb } from '@/lib/seo';

interface PageHeroProps {
    eyebrow: string;
    /** The page's only H1. */
    title: string;
    lede: string;
    image: { src: string; alt: string };
    /** Home first, current page last. */
    crumbs: Crumb[];
}

/**
 * Top of every standalone page: photo, H1, a visible breadcrumb trail and the
 * matching BreadcrumbList structured data. Dark, so the transparent header
 * reads over it exactly as it does on the homepage hero.
 */
export default function PageHero({ eyebrow, title, lede, image, crumbs }: PageHeroProps) {
    return (
        <section className="relative overflow-hidden bg-spruce-dark">
            <div className="absolute inset-0">
                <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover object-center"
                    priority
                    quality={85}
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-scrim-b" />
                <div className="absolute inset-0 bg-gradient-to-r from-spruce-dark/80 via-spruce-dark/40 to-transparent" />
            </div>

            <div className="container relative z-10 pb-14 pt-36 md:pb-20 md:pt-44">
                <nav aria-label="Breadcrumb">
                    <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/70">
                        {crumbs.map((crumb, i) => {
                            const last = i === crumbs.length - 1;
                            return (
                                <li key={crumb.path} className="flex items-center gap-1.5">
                                    {last ? (
                                        <span aria-current="page" className="text-white">
                                            {crumb.name}
                                        </span>
                                    ) : (
                                        <>
                                            <Link href={crumb.path} className="transition-colors hover:text-white">
                                                {crumb.name}
                                            </Link>
                                            <IconChevronRight className="h-3 w-3" />
                                        </>
                                    )}
                                </li>
                            );
                        })}
                    </ol>
                </nav>

                <div className="mt-8 max-w-3xl">
                    <p className="flex items-center gap-2.5 text-white/85">
                        <IconPin className="h-4 w-4 text-brass-light" />
                        <span className="eyebrow">{eyebrow}</span>
                    </p>
                    <h1 className="mt-5 text-[clamp(2.25rem,6vw,4.25rem)] font-semibold text-white">
                        {title}
                    </h1>
                    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">
                        {lede}
                    </p>
                </div>
            </div>

            <JsonLd data={breadcrumbJsonLd(crumbs)} />
        </section>
    );
}
