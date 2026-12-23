---
sidebar_position: 6
title: Editors
---

## Purpose

Editors (and co-editors) are custodians of one specification's text. They keep the working draft technically coherent and make it reflect exactly what the Working Group has decided. They analyse, recommend and draft, in the open. They do not decide the content. The Charter does not define the role; this page sets it out for Appia WGs, based on common standards-body practice. Editors are designated by WG decision for each specification, from open nominations, and recorded in the minutes **[TO CONFIRM]**. See [How people are appointed](index.md#how-people-are-appointed).

## Responsibilities

### The text

- Maintain the specification's working draft on its branch, for example `spec/06-...`, and keep it up to date with `dev`.
- Keep the front matter (status, version, editors) accurate.
- Make editorial changes: spelling, grammar, formatting, numbering, cross-references and consistent terminology.
- Apply the repository's drafting conventions: clause structure, requirement wording and reference tiers.

### Contributions

- Acknowledge each contribution for the specification on its issue within a few working days, and link related contributions.
- Before the meeting, post an analysis on the issue (fit with the baseline, overlaps and conflicts, and a recommended outcome) so the contributor can respond.
- Flag competing contributions to the Chair, so they are taken together.
- Summarise comments made in shared documents onto the issue.

### After a decision

- Implement exactly what the WG decided, in a pull request that references the issue ("Implements #NN"), and ask the contributor to confirm it reflects the decision.
- When text is restructured, show where each accepted change and open contribution ended up.
- When the working draft is ready to become the new baseline, open a Request WG approval issue and a pull request into `dev`. See [The baseline](../governance/baseline.md#changing-the-baseline).

### Issues and comments

- Triage issues for the specification and set their status labels. See [Issues, labels and branches](../github/workflow.md).
- Propose resolutions in a [comment resolution table](../templates/comment-resolution.md) for formal reviews; the WG confirms technical resolutions.

## Authority

| Editors may | Editors must not |
| --- | --- |
| Make editorial changes: spelling, grammar, formatting, numbering, cross-references, consistent terms | Make a substantive change (one that alters a requirement, its scope or how it is implemented) without a WG decision |
| Implement WG decisions, choosing wording where the decision leaves room | Go beyond or against what the WG decided |
| Analyse contributions and recommend an outcome, on the issue and in the meeting | Disposition a Member's substantive contribution among themselves |
| Propose their own text, structure or new draft, as a contribution | Replace the baseline with a new draft without WG approval |
| Ask contributors questions, preferably on the issue | Hold a contribution back from the agenda |
| Triage issues and set status labels | Close a contribution as "not accepted" without a WG decision |
| Ask the WG to decide an open point | Treat an editors' discussion as a WG decision |
| Merge into their own specification branch | Merge into `dev` or `main` |

When in doubt whether a change is editorial or substantive, editors must treat it as substantive and refer it to the WG. A participant who considers an "editorial" change substantive may ask for it to be reverted and brought to the WG.

## Editors' meetings

Editors may meet to prepare drafts, triage and plan. These are working sessions, not WG meetings:

- They must not take decisions on the WG's behalf.
- Any proposal they produce must be brought to the WG as a contribution, circulated by the deadline.
- A short note of what was discussed should be posted on the relevant issues, so participants are not surprised in the WG meeting. **[TO CONFIRM]**

## Further reading

- [Review and disposition](../contributions/review-and-disposition.md): how contributions are presented, decided and recorded.
- [A new draft from the editors](../governance/baseline.md#a-new-draft-from-the-editors): conditions for restructuring a specification.
- [GitHub quick reference: for editors](../github/how-to.md#for-editors).
- The Editors' guide in the `core-specifications` repository (`docs/editors-guide.md`).
