// @ts-check

const SITE = 'https://appiafoundation.org';
const REPO = 'https://github.com/appia-foundation/governance_and_process_guidelines';
const LOGO_WHITE = 'img/Appia-logo_horizontal-white.svg';
const ICON_COLOUR = 'img/Appia-logo_icon-color.svg';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Appia Foundation: Specification Collaboration and Governance',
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
      docs: { sidebar: { hideable: true, autoCollapseCategories: true } },
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      colorMode: { defaultMode: 'dark', respectPrefersColorScheme: true },
      navbar: {
        title: 'Specification Collaboration and Governance',
        logo: { alt: 'Specification Collaboration and Governance home', src: LOGO_WHITE, href: '/' },
        items: [
          { to: '/docs/contributions/overview', label: 'Before', position: 'left', activeBaseRegex: '/docs/(contributions/(overview|submitting)|meetings/(cycle|agenda))' },
          { to: '/docs/meetings/running', label: 'During', position: 'left', activeBaseRegex: '/docs/(meetings/running|contributions/review-and-disposition|governance/(decision-making|review-issues))' },
          { to: '/docs/meetings/minutes', label: 'After', position: 'left', activeBaseRegex: '/docs/(meetings/minutes|governance/baseline)' },
          { to: '/docs/governance/structure', label: 'Governance', position: 'left', activeBaseRegex: '/docs/(governance/(structure|membership-agreement)|roles)' },
          { to: '/docs/github/overview', label: 'GitHub', position: 'left', activeBaseRegex: '/docs/github/' },
          { to: '/docs/reference/faq', label: 'FAQ', position: 'left' },
          { type: 'search', position: 'right' },
          { href: REPO, position: 'right', className: 'header-github-link', 'aria-label': 'GitHub repository' },
          { to: '/docs/contributions/submitting', label: 'Make a contribution', position: 'right', className: 'navbar-cta' },
        ],
      },
      footer: {
        style: 'dark',
        logo: { alt: 'Appia Foundation', src: LOGO_WHITE, href: SITE, width: 180, target: '_blank' },
        links: [
          {
            title: 'The meeting cycle',
            items: [
              { label: '1 · Before the meeting', to: '/docs/contributions/overview' },
              { label: '2 · During the meeting', to: '/docs/meetings/running' },
              { label: '3 · After the meeting', to: '/docs/meetings/minutes' },
              { label: 'Make a contribution', to: '/docs/contributions/submitting' },
            ],
          },
          {
            title: 'How Appia is governed',
            items: [
              { label: 'Governance structure', to: '/docs/governance/structure' },
              { label: 'Roles and responsibilities', to: '/docs/roles' },
              { label: 'Membership Agreement Package', to: '/docs/governance/membership-agreement' },
              { label: 'Working in GitHub', to: '/docs/github/overview' },
            ],
          },
          {
            title: 'Reference',
            items: [
              { label: 'Templates', to: '/docs/templates' },
              { label: 'FAQ', to: '/docs/reference/faq' },
              { label: 'Glossary', to: '/docs/reference/glossary' },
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
