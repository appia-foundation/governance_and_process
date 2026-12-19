# Appia Foundation: Governance and Process

> **Status: DRAFT for Working Group adoption, 19 December 2026.** Not yet agreed by any Appia Working Group or the Steering Committee. Items marked **[TO CONFIRM]** are proposals.

One shared way of working for Appia Working Groups, task forces and editors: how contributions are made against a baseline, circulated before meetings, presented, decided and recorded; how meetings and minutes are run; and how GitHub is used to collaborate.

It responds to [core-specifications#56](https://github.com/appia-foundation/core-specifications/issues/56) and is built on Appendix A (Traditional Mode Governance) of the Appia Working Group Charter.

The site uses the same Docusaurus setup and look as [Membership-Support](https://github.com/appia-foundation/Membership-Support).

## Layout

| Path | Contents |
| --- | --- |
| `src/pages/index.js` | Home page: hero, section cards, situations, contribution lifecycle and meeting cycle |
| `docs/getting-started.md` | The ten rules and where they come from |
| `docs/governance/` | Roles and structure, decision-making, the baseline and approval path |
| `docs/contributions/` | Overview, submitting, review and disposition, editors |
| `docs/meetings/` | Meeting cycle, agenda, running the meeting, minutes |
| `docs/github/` | Where things live; issues, labels and branches |
| `docs/templates/` | Agenda, minutes, contribution (including an issue form), comment resolution table, emails |
| `docs/reference/` | FAQ, sources and rule map, glossary, points to confirm |
| `src/components/ContributionFlow/steps.js` | The nine contribution steps shown on the home page |
| `src/components/MeetingCycle/index.js` | The meeting cycle timings shown on the home page and the cycle page |

If you change a timing (for example the contribution deadline), change it in `MeetingCycle/index.js`, `ContributionFlow/steps.js` and the pages that mention it. `grep -rn "7 calendar days" docs src` finds them.

## Working locally

```bash
npm install
npm start       # local preview at http://localhost:3000/governance_and_process/
npm run build   # static output in build/
```

Broken internal links fail the build.

## Publishing

Every push to `main` builds the site and deploys it to GitHub Pages through `.github/workflows/deploy.yml`. In the repository settings, under Pages, set the source to **GitHub Actions**. The site is then at https://appia-foundation.github.io/governance_and_process/.

GitHub Pages is only available for a private repository on a paid GitHub plan. While this repository is private on the free plan, preview the site locally, or make the repository public once the Project agrees the content can be public.

## Conventions

- British English and UK date formats (for example, 19 December 2026).
- Roles, not names: do not add the names of individual participants to these pages.
- Clause references are to the non-executable preview of the agreement package (JDF v6.0, Appia 1.0). The executed documents control.
- The draft banner is added by `src/theme/DocItem/Content/index.js`. Remove it there when the WG adopts the guide.
