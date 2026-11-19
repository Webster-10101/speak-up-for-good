/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin file-tracing to this project; a stray lockfile higher up the tree
  // otherwise makes Next 15 infer the wrong workspace root.
  outputFileTracingRoot: __dirname,
  async redirects() {
    return [
      // The quiz moved to alistairwebster.com (Nov 2026). Query strings (answers,
      // results, campaign tags) carry across. Temporary (307) so it can be
      // rolled back without browsers caching it; make permanent once settled.
      {
        source: '/speaker-quiz',
        destination: 'https://alistairwebster.com/speaker-quiz',
        permanent: false,
      },
      {
        source: '/speaker-quiz/:path*',
        destination: 'https://alistairwebster.com/speaker-quiz/:path*',
        permanent: false,
      },
      {
        source: '/performers',
        destination: '/comedians',
        permanent: true,
      },
      {
        source: '/eag',
        destination: '/consultation?utm_source=eag&utm_medium=conference&utm_campaign=eag_london_may_2026',
        permanent: false,
      },
    ]
  },
}

module.exports = nextConfig 