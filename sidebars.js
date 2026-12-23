/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
// The guide follows the meeting cycle: before, during and after the meeting.
// How Appia is governed, GitHub, templates and reference material follow.
// The "Next" and "Previous" links at the foot of each page use this order.
const sidebars = {
  guide: [
    'getting-started',
    {
      type: 'category',
      label: '1 · Before the meeting',
      collapsed: true,
      items: ['contributions/overview', 'contributions/submitting', 'meetings/cycle', 'meetings/agenda'],
    },
    {
      type: 'category',
      label: '2 · During the meeting',
      collapsed: true,
      items: ['meetings/running', 'contributions/review-and-disposition', 'governance/decision-making', 'governance/review-issues'],
    },
    {
      type: 'category',
      label: '3 · After the meeting',
      collapsed: true,
      items: ['meetings/minutes', 'governance/baseline'],
    },
    {
      type: 'category',
      label: 'How Appia is governed',
      collapsed: true,
      items: [
        'governance/structure',
        {
          type: 'category',
          label: 'Roles and responsibilities',
          link: {type: 'doc', id: 'roles/index'},
          collapsed: true,
          items: [
            'roles/steering-committee',
            'roles/wg-chair',
            'roles/vice-chair',
            'roles/task-force-leads',
            'roles/editors',
            'roles/contributors',
            'roles/repository-administrator',
          ],
        },
        'governance/membership-agreement',
      ],
    },
    {
      type: 'category',
      label: 'Working in GitHub',
      collapsed: true,
      items: ['github/overview', 'github/how-to', 'github/workflow', 'github/member-test-repository'],
    },
    {
      type: 'category',
      label: 'Templates',
      link: {type: 'doc', id: 'templates/index'},
      collapsed: true,
      items: ['templates/agenda', 'templates/contribution', 'templates/review-issue', 'templates/minutes', 'templates/comment-resolution', 'templates/emails'],
    },
    {
      type: 'category',
      label: 'Reference',
      collapsed: true,
      items: ['reference/faq', 'reference/glossary', 'reference/sources', 'reference/open-points'],
    },
  ],
};

module.exports = sidebars;
