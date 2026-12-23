---
sidebar_position: 1
title: Start here
description: 'How Appia Working Groups develop specifications, in three stages: before, during and after the meeting.'
---

<Summary>

Appia Working Groups develop specifications by consensus. This guide sets out how that works in practice, for every Working Group (WG), task force and editing team: everyone can see what is proposed, has time to review it, and gets a fair hearing before anything is decided. It follows the meeting cycle in **three stages**.

</Summary>

## The meeting cycle {#meeting-cycle}

<Cards cols={3} items={[
  {icon: '📝', stage: 'before', title: '1 · Before the meeting', text: 'Register contributions in GitHub, circulate them and the agenda a week ahead.', points: ['Contributions overview', 'Submitting a contribution', 'The meeting cycle', 'Setting the agenda'], to: '/docs/contributions/overview'},
  {icon: '🎤', stage: 'during', title: '2 · During the meeting', text: 'Contributors present, the WG discusses, the Chair judges consensus.', points: ['Running the meeting', 'Review and disposition', 'Decision-making', 'Reviews and votes in GitHub'], to: '/docs/meetings/running'},
  {icon: '🗒️', stage: 'after', title: '3 · After the meeting', text: 'Record every decision, implement it, and approve it into the baseline.', points: ['Minutes and decision records', 'The baseline and approval path'], to: '/docs/meetings/minutes'},
]} />

## How a contribution moves {#how-a-contribution-moves}

<Flow label="How a contribution moves" steps={[
  {title: 'Register it', role: 'contrib', text: 'Contribution issue, 7 days before the meeting', to: '/docs/contributions/submitting'},
  {title: 'On the agenda', role: 'chair', text: 'Every on-time contribution is listed', to: '/docs/meetings/agenda'},
  {title: 'Present and decide', role: 'wg', text: 'Consensus, or a vote if needed', to: '/docs/governance/decision-making'},
  {title: 'Record it', role: 'chair', text: 'Minutes and the issue', to: '/docs/meetings/minutes'},
  {title: 'Into the baseline', role: 'editor', text: 'Implemented, approved, merged', to: '/docs/governance/baseline'},
]} />

## Ground rules {#ground-rules}

<Cards cols={3} items={[
  {icon: '§', title: 'The WG decides', text: 'Not individuals. Consensus first; a Supermajority Vote only if consensus cannot be reached.', to: '/docs/governance/decision-making'},
  {icon: '📌', title: 'Work from the baseline', text: 'Every contribution says which approved version it changes. A new draft is a contribution too.', to: '/docs/governance/baseline'},
  {icon: '⏱️', title: 'Circulate before deciding', text: 'Contributions in 7 days ahead. Late material is for discussion only unless nobody objects.', to: '/docs/contributions/submitting'},
  {icon: '🗂️', title: 'GitHub is the record', text: 'Contributions, comments, reviews and votes live in issues. Email carries the link only.', to: '/docs/github/overview'},
  {icon: '✍️', title: 'Recorded, or not decided', text: 'Every decision goes in the minutes and on its issue, with a reason.', to: '/docs/meetings/minutes'},
  {icon: '©️', title: 'Contributing binds you', text: 'Material offered for a deliverable carries the Charter\'s copyright and patent terms.', to: '/docs/contributions/overview#why-contributions-matter'},
]} />

## Who it is for {#who-it-is-for}

| You are… | Start with |
| --- | --- |
| A **participant** proposing or reviewing text | [Contributions overview](contributions/overview.md) |
| An **editor** maintaining a specification | [Editors](roles/editors.md) |
| A **Chair, Vice Chair or task force lead** | [WG Chair](roles/wg-chair.md) and [The meeting cycle](meetings/cycle.md) |
| On the **Steering Committee** | [Steering Committee](roles/steering-committee.md) |

Use the **Search** box at the top of any page, or the [FAQ](reference/faq.md), for quick answers.

## Where the rules come from {#where-the-rules-come-from}

| Order | Document | What it covers |
| --- | --- | --- |
| 1 | [Membership Agreement](governance/membership-agreement.md#membership-agreement) | Each Member's commitment to the Project |
| 2 | [Project Charter](governance/membership-agreement.md#project-charter) | Governance, IP, confidentiality, antitrust |
| 3 | [Working Group Charter](governance/membership-agreement.md#working-group-charter), with [Appendix A](governance/membership-agreement.md#appendix-a-traditional-mode-governance) | How WGs decide, vote and approve deliverables |
| 4 | Policies and procedures approved by the Steering Committee | Including the Appia Working Group Procedures, once approved |
| 5 | This guide | How to apply the above, day to day |

Where documents conflict, they take precedence in this order ([Membership Agreement §3](governance/membership-agreement.md#ma-3); [Project Charter §20](governance/membership-agreement.md#pc-20)). This guide explains the rules; it does not change them. Items marked **[TO CONFIRM]** are working practice awaiting WG adoption, listed on [Points to confirm](reference/open-points.md).

## How this guide is adopted {#how-this-guide-is-adopted}

1. It is circulated to the WG in a [review issue](governance/review-issues.md), like any contribution.
2. Comments receive a recorded outcome.
3. The WG approves it and records the decision. The procedures it describes are then put to the Steering Committee for approval.
