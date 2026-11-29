/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // Old portfolio URL kept working after the page was renamed.
    return [{ source: "/services/ai-portfolio-website", destination: "/services/portfolio-website", permanent: true }];
  },
};
export default nextConfig;
