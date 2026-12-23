---
sidebar_position: 3
title: The Baseline and Approval Path
---

<Summary>

Every specification has exactly one **baseline**: the version of the text the WG has approved as the basis for further work. Contributions propose changes to it. The baseline changes only when the WG approves a new version. A draft prepared by anyone, including the editors, is a proposal until then.

</Summary>

## Rationale

If contributions target different versions, or a new draft supersedes the agreed text without a WG decision, contributions are lost and the current text becomes ambiguous. The Charter prevents this: once the WG approves a document as a **Draft Deliverable**, it "becomes the basis for all going forward work on that deliverable" ([Appendix A §4.1](membership-agreement.md#app-a-4-1)) **(Charter)**.

## Lifecycle of a specification

<Flow label="Lifecycle of a specification" steps={[
  {title: 'Proposals', role: 'contrib', text: 'Contributions, outlines and candidate drafts'},
  {title: 'Baseline', role: 'wg', text: 'WG approves a Draft Deliverable; merged into dev'},
  {title: 'Working draft', role: 'editor', text: 'Editors implement agreed changes'},
  {title: 'WG Approved Deliverable', role: 'wg', text: 'The WG agrees it meets its Scope'},
  {title: 'Final Deliverable', role: 'sc', text: 'Steering Committee, at least 30 days later'},
  {title: 'Published', role: 'pc', text: 'With licence terms and disclaimers; merged into main'},
]} />

| Stage | Definition | Decided by | Record | Source |
| --- | --- | --- | --- | --- |
| **Pre-baseline proposals** | Outlines, structures and starting texts from contributors or editors | No one yet | [Contribution](../contributions/submitting.md) issues | |
| **Baseline (Draft Deliverable)** | The text the WG has approved as the basis for further work; updated each time the WG approves accepted changes | WG | WG decision in the minutes; merged into `dev`; version or commit recorded | [Appendix A §4.1](membership-agreement.md#app-a-4-1), [§6.5](membership-agreement.md#app-a-6-5) |
| **Working draft** | The baseline plus changes the WG has agreed but not yet approved as a new baseline | Editors, implementing WG decisions | Specification branch, for example `spec/06-...` | Working practice |
| **WG Approved Deliverable** | The WG agrees the deliverable meets the objectives in its Scope | WG, on presentation by the Chair | WG decision and date | [Appendix A §4.2](membership-agreement.md#app-a-4-2) |
| **Final Deliverable** | Approved by the Steering Committee, **no sooner than 30 days** after WG approval | Steering Committee | SC decision; merged to `main`; release tag | [Appendix A §4.3](membership-agreement.md#app-a-4-3) |
| **Publication** | Published with the licence terms and disclaimers | Project Chairperson | GitHub Release | [Appendix A §4.4](membership-agreement.md#app-a-4-4) |

[Non-Substantive Changes](membership-agreement.md#app-a-6-9) (grammar, spelling, typography, formatting, or explanatory text that does not affect technical implementation) may be approved by the Steering Committee immediately after WG approval, without the 30-day period ([Appendix A §4.6](membership-agreement.md#app-a-4-6)) **(Charter)**. The repository mapping of these stages to branches and labels is in [Issues, labels and branches](../github/workflow.md).

## Establishing the first baseline

When a specification starts, or when there are competing starting points:

1. **Every candidate is a contribution.** This includes a draft prepared by the editors and any Member's proposed text or structure. Each must be registered as a Contribution issue and circulated by the deadline.
2. **Each candidate is presented** at a WG meeting by its author.
3. **The WG chooses**, by Consensus, one of:
   - one candidate as the baseline;
   - one candidate as the baseline, with named parts of another merged in;
   - a structure (table of contents) first, then text clause by clause; or
   - a merged draft prepared by named people, which returns as a contribution for approval.
4. **If there is no Consensus**, the WG may allow more time or decide by [Supermajority Vote](decision-making.md#when-consensus-cannot-be-reached-the-supermajority-vote).
5. **The Chair records** the decision and the exact version of the chosen text (issue number and commit, or file and date).

Until step 5 is complete there is no baseline, and editors must not treat any single draft as the agreed text.

## Changing the baseline

- Contributions must be made against the **current baseline** and must state the version they apply to.
- Editors implement accepted contributions in the working draft. See [Editors](../roles/editors.md).
- At a point the Chair proposes (for example after each meeting that accepts changes, or at a milestone), the WG approves the working draft as the new baseline. A Chair then merges it into `dev` with the `wg-approved` label.
- The Chair announces the new baseline version ([email E7](../templates/emails.md#e7-new-baseline-approved)), so the next round of contributions targets it.

## A new draft from the editors

Editors sometimes need to restructure a specification. That is legitimate, subject to these conditions:

- A restructure or rewrite must be submitted as a **contribution**, registered and circulated like any other, stating what changed and why.
- It must show how existing contributions and accepted comments are carried across, or list those it drops with reasons.
- Contributions already submitted against the current baseline must not be set aside because a new draft exists. They are considered on their merits, or their authors are asked to rebase them once the WG has approved the new baseline.

## Recording the baseline

Each specification repository should record the current baseline in a single, well-known location, such as the specification's `README.md`: version, approval date, decision reference (minutes or issue) and commit. **[TO CONFIRM location]**
