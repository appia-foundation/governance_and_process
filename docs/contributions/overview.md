---
sidebar_position: 1
title: Contributions Overview
---

import ContributionFlow from '@site/src/components/ContributionFlow';

## Why contributions matter

Contributions are how a specification is built. Every clause in an Appia specification starts as a Member's contribution, and every Member's contribution is handled the same way: registered, circulated, presented by its author, decided by the Working Group and given a recorded outcome. That is what makes the result a consensus of the WG rather than the view of whoever holds the pen.

A contribution also carries **intellectual property commitments**. Material a Member offers for inclusion in a deliverable, including something said in a meeting, is a Contribution under the Charter, and the Charter's copyright and patent terms apply to it ([Appendix A §6.3](../governance/membership-agreement.md#app-a-6-3); [Project Charter §10](../governance/membership-agreement.md#pc-10)). Contribute only material you have the right to contribute.

## At a glance

- **What:** new or changed text, a new structure, a complete draft, or a task force's output.
- **Where:** the GitHub repository for the specification or task force, using its **Contribution** issue form.
- **When:** at least **7 calendar days** before the meeting that is to discuss it (14 for an in-person meeting) **[TO CONFIRM]**. Earlier is better: it is circulated as soon as it is registered.
- **Against:** the current approved [baseline](../governance/baseline.md), with its version stated.
- **Then:** listed on the agenda, reviewed on the issue, presented by you, decided by the WG, and recorded.

## What counts as a contribution

Under the Charter, a Contribution is any material a Member submits for inclusion in a Draft or Final Deliverable, including changes to existing work, by any electronic, oral or written communication ([Appendix A §6.3](../governance/membership-agreement.md#app-a-6-3)). Two markings take material outside that definition:

- **"Not a Contribution"**, marked clearly in writing.
- **"Not a Contribution unless incorporated into a Draft Deliverable"**, for a starting point offered for discussion.

The markings change the IP position, not whether the WG can discuss the material. Ask your own counsel if in doubt.

## Kinds of contribution

| Kind | Example | Who decides |
| --- | --- | --- |
| **Text change** | New or revised clause, table, figure or definition | The WG |
| **Structural proposal** | New outline, reordering clauses, splitting a specification | The WG |
| **Candidate draft** | A complete proposed draft, including one from the editors | The WG, as a baseline decision |
| **Task force output** | A task force's agreed proposal, brought by its [lead](../roles/task-force-leads.md) | The WG |
| **Review comment** | A comment on specific baseline text | Editors (editorial) or the WG (technical) |
| **Discussion paper** | Background, analysis or options, with no text to adopt | Discussion only |
| **Editorial fix** | Typos, formatting, broken references ([Non-Substantive Changes](../governance/membership-agreement.md#app-a-6-9)) | Editors |

## Issue forms in every repository

Each specification and task force repository has issue forms. They ask for exactly what the WG needs, apply the right labels, and route the issue to the right people. Open the repository, click **Issues**, then **New issue**, and pick the form.

| Form | Use it to | Who |
| --- | --- | --- |
| **Contribution** | Submit a contribution for the WG to consider and decide | Any WG Participant |
| **Spec change** | Raise a problem or suggest a change to one specification, for the editors to pick up. If it needs a WG decision, it becomes a Contribution | Any WG Participant |
| **Cross-spec issue** | Raise something affecting several specifications | Any WG Participant |
| **Review comment** | Comment on specific text | Any WG Participant |
| **General question** | Ask about the process or the repository | Anyone with access |
| **Review or call for consensus** | Ask the group to comment or object by a closing time | Chairs and task force leads |
| **Electronic vote** | Hold a yes/no Supermajority Vote | Chairs |
| **Request WG approval** | Ask the WG to approve a specification branch into `dev` | Editors |

| Repository | Forms available |
| --- | --- |
| `core-specifications` | All of the above |
| `TF-Conformity-Assessment` | Spec change, Cross-spec issue, Review comment, General question. Contribution: being added **[TO CONFIRM]** |
| `Appia_Working_Group_Procedures` | Contribution, Review comment, General question, Review, Electronic vote |

If a repository you work in has no Contribution form, ask the [Repository Administrator](../roles/repository-administrator.md).

## The lifecycle

<ContributionFlow />

## In this section

- [Submitting a contribution](submitting.md): where, by when and what to include.
- [Review and disposition](review-and-disposition.md): presenting, deciding and recording the outcome.
- [Editors](../roles/editors.md): what editors may and may not do with contributions.
