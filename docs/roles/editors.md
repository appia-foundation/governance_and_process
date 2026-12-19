---
sidebar_position: 6
title: Editors
---

## Purpose

Editors (and co-editors) look after the text of one specification. They make the working draft read well and reflect exactly what the Working Group has decided. They analyse, recommend and draft, openly. They do not decide the content. **[TO CONFIRM]** that editors are designated by WG decision, recorded in the minutes.

## Responsibilities

### The text

- Maintain the specification's working draft on its branch, for example `spec/06-...`.
- Keep the specification's front matter (status, version, editors) accurate.
- Make editorial changes: spelling, grammar, formatting, numbering, cross-references and consistent terms.
- Follow the drafting conventions in the repository (clause structure, requirement wording, reference tiers).
- Keep the branch up to date with `dev`.

### Contributions

- Acknowledge each contribution for the specification on its issue within a few working days, and link related contributions.
- Before the meeting, post an analysis on the issue: how it fits the baseline, overlaps or conflicts, and a suggested way forward, so the contributor can respond.
- Flag competing contributions to the Chair, so they are taken together.
- Summarise comments made in shared documents onto the issue.

### After a decision

- Implement exactly what the WG decided, in a pull request that says "Implements #NN", and ask the contributor to check it.
- Carry contributions across when text is restructured, showing where each accepted change and open contribution ended up.
- When the working draft is ready to become the new baseline, open a Request WG approval issue and a pull request into `dev`.

### Issues and comments

- Triage issues for the specification and set their status labels.
- Propose resolutions in a comment resolution table for formal reviews; the WG confirms technical resolutions.

## What editors may and may not do

| Editors may | Editors may not |
| --- | --- |
| Make editorial changes | Make a substantive change without a WG decision |
| Implement WG decisions, and choose wording where the decision leaves room | Go beyond or against what the WG decided |
| Analyse contributions and recommend an outcome, on the issue and in the meeting | Reach a disposition on another member's substantive contribution among themselves |
| Propose their own text, structure or new draft, as a contribution | Replace the baseline with a new draft without WG approval |
| Ask contributors questions, preferably on the issue | Hold a contribution back from the agenda |
| Triage issues and set status labels | Close a contribution as "not accepted" without a WG decision |
| Hold editors' working sessions | Treat an editors' discussion as a WG decision |
| Merge into their own specification branch | Merge into `dev` or `main` |

When in doubt whether a change is editorial or substantive, treat it as substantive and ask the WG.

See also [Editors in the contribution process](../contributions/editors.md) and the Editors' guide in the `core-specifications` repository.
