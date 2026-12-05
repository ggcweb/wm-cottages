/** @type {import('next').NextConfig} */
const nextConfig = {
    // Pages live at /cabins/, /things-to-do/ etc.; canonicals and the sitemap use the same form.
    trailingSlash: true,
    images: {
        formats: ['image/avif', 'image/webp'],
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
        minimumCacheTTL: 60,
    },
    // The *.vercel.app host serves the same pages as www.wmcottage.com; keep it out of search.
    async headers() {
        return [
            {
                source: '/:path*',
                has: [{ type: 'host', value: '(?<sub>.*)\\.vercel\\.app' }],
                headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
            },
        ];
    },
};

export default nextConfig;
