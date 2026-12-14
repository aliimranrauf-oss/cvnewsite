/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // Old portfolio URL kept working after the page was renamed.
    return [
      { source: "/services/ai-portfolio-website", destination: "/services/portfolio-website", permanent: true },
      // The AI Receptionist page used to live at /services/ai-call-agent.
      { source: "/services/ai-call-agent", destination: "/services/ai-receptionist", permanent: true },
    ];
  },
};
export default nextConfig;
