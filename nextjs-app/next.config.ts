
const nextConfig = {
  devIndicators: {
    allowedDevOrigins: [
      "https://3000-firebase-rag-chatbot-1764498298959.cluster-m7dwy2bmizezqukxkuxd55k5ka.cloudworkstations.dev"
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
