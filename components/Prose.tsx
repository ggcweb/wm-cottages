import type { ReactNode } from 'react';

interface ProseSectionProps {
    id?: string;
    eyebrow?: string;
    title: string;
    children: ReactNode;
    tone?: 'light' | 'warm';
    /** Optional right-hand column (a photo, a fact list). */
    aside?: ReactNode;
}

/** A plain reading section: eyebrow, H2 and body copy, with an optional aside. */
export function ProseSection({ id, eyebrow, title, children, tone = 'light', aside }: ProseSectionProps) {
    return (
        <section
            id={id}
            className={`px-5 py-16 sm:px-6 md:py-24 ${tone === 'warm' ? 'bg-birch-100' : 'bg-birch-50'}`}
        >
            <div className={`container ${aside ? 'grid gap-12 lg:grid-cols-12 lg:gap-16' : ''}`}>
                <div className={aside ? 'lg:col-span-7' : 'max-w-3xl'}>
                    {eyebrow && (
                        <p className="eyebrow flex items-center gap-2.5 text-barn">
                            <span className="h-px w-8 bg-barn/40" />
                            {eyebrow}
                        </p>
                    )}
                    <h2 className="mt-5 text-[clamp(1.875rem,4vw,2.75rem)] font-semibold text-ink">{title}</h2>
                    <div className="prose-copy mt-6">{children}</div>
                </div>
                {aside && <div className="lg:col-span-5">{aside}</div>}
            </div>
        </section>
    );
}
