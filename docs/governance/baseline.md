---
sidebar_position: 3
title: The Baseline and Approval Path
---

## In short

Every specification has one **baseline**: the version of the text the WG has agreed to work from. Contributions propose changes to it. The baseline changes only when the WG approves a new version. A draft prepared by anyone, including the editors, is a proposal until then.

## Why it matters

If people contribute against different versions, or a new draft appears without the WG agreeing it, contributions get lost and nobody can tell which text is current. The Charter avoids this: once the WG approves a document as a **Draft Deliverable**, it "becomes the basis for all going forward work on that deliverable" ([App. A §4.1](../reference/membership-agreement.md#app-a-4-1)).

## The stages of a specification

| Stage | What it is | Who decides | How it is recorded | Source |
| --- | --- | --- | --- | --- |
| **Pre-baseline proposals** | Outlines, structures and starting texts offered by contributors or editors | Nobody yet | Contribution issues | |
| **Baseline (Draft Deliverable)** | The text the WG has agreed to work from. Updated each time the WG approves accepted contributions. | WG | WG decision in the minutes; merged into `dev`; version or commit recorded | [App. A §4.1](../reference/membership-agreement.md#app-a-4-1) |
| **Working draft** | The editors' current text: the baseline plus changes the WG has agreed but not yet approved as a new baseline | Editors, implementing WG decisions | Spec branch, for example `spec/06-...` | Working practice |
| **WG Approved Deliverable** | The WG agrees the deliverable meets the objectives in its Scope | WG, on presentation by the Chair | WG decision; date recorded | [App. A §4.2](../reference/membership-agreement.md#app-a-4-2) |
| **Final Deliverable** | Approved by the SC, **no sooner than 30 days** after WG approval | Steering Committee | SC decision; merged to `main`; release tag | [App. A §4.3](../reference/membership-agreement.md#app-a-4-3) |
| **Publication** | Published with the licence terms and disclaimers | Project Chairperson | GitHub Release | [App. A §4.4](../reference/membership-agreement.md#app-a-4-4) |

Non-substantive changes (grammar, spelling, formatting, explanatory text that does not affect implementation) can be approved by the SC straight after WG approval, without the 30-day wait ([App. A §4.6](../reference/membership-agreement.md#app-a-4-6)).

## Setting the first baseline

When a specification starts, or when there are competing starting points:

1. **Every candidate is a contribution.** This includes a draft prepared by the editors and any member's proposed text or structure. Each is raised as a Contribution issue and circulated by the deadline.
2. **Each is presented** at a WG meeting by its author.
3. **The WG chooses** by consensus one of these:
   - one candidate as the baseline,
   - one candidate as the baseline, with named parts of another to be merged in,
   - a structure (table of contents) first, then text clause by clause, or
   - ask the editors to prepare a merged draft, which comes back as a contribution for approval.
4. **If there is no consensus**, the WG may take more time, or decide by Supermajority Vote.
5. **The Chair records** the decision, the chosen text and its exact version (issue number and commit, or file and date).

Until step 5, there is no baseline, and editors do not treat any one draft as "the" text.

## Changing the baseline

- Contributions are made against the **current baseline**, and say which version they apply to.
- The editors implement accepted contributions in the working draft.
- At a point the Chair proposes (for example, after each meeting that accepts changes, or at a milestone), the WG approves the working draft as the new baseline. A Chair merges it into `dev` with the `wg-approved` label. See [GitHub workflow](../github/workflow.md).
- The Chair announces the new baseline version, so the next round of contributions targets it.

## A new draft from the editors

Editors sometimes need to restructure a specification. That is welcome, but:

- A restructure or rewrite is a **contribution**, raised and circulated like any other, with an explanation of what changed and why.
- It must show how existing contributions and accepted comments are carried across, or list those it drops and why.
- Contributions already submitted against the current baseline are not set aside because a new draft exists. They are considered, or their authors are asked to rebase them once the WG has agreed the new baseline.

## Recording the baseline

Each specification repository records the current baseline in one place that everyone can find, for example the specification's `README.md`: version, date approved, the decision reference (minutes or issue) and the commit. **[TO CONFIRM where]**
