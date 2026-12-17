/** @type {import('next').NextConfig} */
const nextConfig = {
  // Reopening a page within 30s is instant. Saving anything (revalidatePath) clears this cache.
  experimental: { staleTimes: { dynamic: 30 } },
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
