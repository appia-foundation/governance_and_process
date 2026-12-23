// @ts-check

const SITE = 'https://appiafoundation.org';
const REPO = 'https://github.com/appia-foundation/governance_and_process_guidelines';
const LOGO_WHITE = 'img/Appia-logo_horizontal-white.svg';
const ICON_COLOUR = 'img/Appia-logo_icon-color.svg';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Appia Foundation: Governance and Process',
  tagline: 'How Appia Working Groups make contributions, run meetings, take decisions and use GitHub',
  favicon: ICON_COLOUR,

  // GitHub Pages: https://appia-foundation.github.io/governance_and_process_guidelines/
  url: 'https://appia-foundation.github.io',
  baseUrl: '/governance_and_process_guidelines/',
  organizationName: 'appia-foundation',
  projectName: 'governance_and_process_guidelines',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  markdown: { hooks: { onBrokenMarkdownLinks: 'throw' } },

  i18n: { defaultLocale: 'en', locales: ['en'] },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: 'docs',
          sidebarPath: './sidebars.js',
          editUrl: `${REPO}/edit/main/`,
        },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
      }),
    ],
  ],

  // Site-wide search box in the navbar (built at compile time; no external service).
  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en'],
        indexBlog: false,
        docsRouteBasePath: '/docs',
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: ICON_COLOUR,
      // Sidebar sections start closed; opening one closes the others.
      docs: { sidebar: { autoCollapseCategories: true } },
      colorMode: { defaultMode: 'dark', respectPrefersColorScheme: true },
      navbar: {
        title: 'Governance and Process',
        logo: { alt: 'Governance and Process home', src: LOGO_WHITE, href: '/' },
        items: [
          { type: 'docSidebar', sidebarId: 'guide', position: 'left', label: 'Guide' },
          { to: '/docs/templates', label: 'Templates', position: 'left' },
          { to: '/docs/reference/faq', label: 'FAQ', position: 'left' },
          { type: 'search', position: 'right' },
          { href: SITE, label: 'Appia Foundation', position: 'right', target: '_blank', rel: 'noopener noreferrer' },
          { href: REPO, position: 'right', className: 'header-github-link', 'aria-label': 'GitHub repository' },
          { to: '/docs/contributions/submitting', label: 'Make a contribution', position: 'right', className: 'navbar-cta' },
        ],
      },
      footer: {
        style: 'dark',
        logo: { alt: 'Appia Foundation', src: LOGO_WHITE, href: SITE, width: 180, target: '_blank' },
        links: [
          {
            title: 'Guide',
            items: [
              { label: 'Getting started', to: '/docs/getting-started' },
              { label: 'Roles and responsibilities', to: '/docs/roles' },
              { label: 'Contributions', to: '/docs/contributions/overview' },
              { label: 'Meetings', to: '/docs/meetings/cycle' },
              { label: 'Membership Agreement Package', to: '/docs/governance/membership-agreement' },
              { label: 'Working in GitHub', to: '/docs/github/overview' },
            ],
          },
          {
            title: 'Reference',
            items: [
              { label: 'Templates', to: '/docs/templates' },
              { label: 'FAQ', to: '/docs/reference/faq' },
              { label: 'Sources and rule map', to: '/docs/reference/sources' },
              { label: 'Points to confirm', to: '/docs/reference/open-points' },
            ],
          },
          {
            title: 'Appia Foundation',
            items: [
              { label: 'appiafoundation.org', href: SITE },
              { label: 'GitHub', href: 'https://github.com/appia-foundation' },
              { label: 'Membership Support', href: 'https://appia-foundation.github.io/Membership-Support/' },
              { label: 'JDF policies', href: 'https://jointdevelopment.org/policies/' },
            ],
          },
        ],
        copyright: `Joint Development Foundation Projects, LLC, APPIA Series. This is draft guidance for Working Group adoption and is subject to change. The executed Project Charter and Working Group Charter take precedence.`,
      },
      prism: {},
    }),
};

module.exports = config;
