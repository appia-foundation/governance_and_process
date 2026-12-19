---
sidebar_position: 1.5
title: "Process Note: Contributions (issue #56)"
---

## In short

This note answers the six points raised in `core-specifications` issue #56, for agreement at the January follow-up meeting. It applies to all the core specifications, not just spec 06. The rest of this guide gives the detail; the links point to it.

Rules taken from the Working Group Charter, Appendix A, are marked **(Charter)**. Everything else is proposed for the WG to agree **(Proposed)**.

## 1. How contributions are submitted, and the deadline

- **Every contribution is registered as a GitHub issue** using the **Contribution** form: in `core-specifications` for the core specifications, or in the task force's repository (for example `TF-Conformity-Assessment`). The issue gives it a number, an author, a date and a place for comments. **(Proposed)**
- **The form asks only for the essentials**: the specification (or task force document), the section being updated, a summary and rationale, the proposed text or a link, related contributions and the type of change. The specification's lead (or the task force leads) is assigned automatically, and the issue is circulated to members for review.
- **The material can be in any usable form**: text in the issue, a pull request against the spec branch, or a linked Word or Google document. If it is a document, the issue links to it and says which version is being proposed. A document shared only on the drive or by email, with no issue, is not on the record.
- **The contribution says which baseline it changes**, in the summary: the version, commit or dated draft it is made against.
- **Deadline:** contributions for discussion at a meeting, including any that need a decision, are submitted **7 calendar days before the meeting**, so they can be circulated to members. Revised versions, with changes marked, can follow up to 2 working days before. **(Proposed)**
- Anything presented in a meeting with the intent of inclusion in a deliverable may count as a Contribution for IP purposes, unless it is marked "not a Contribution" in writing. **(Charter, App. A §6.3)**

Detail: [Submitting a contribution](contributions/submitting.md).

## 2. How contributions are prioritised and placed on the agenda

- **Every contribution received by the deadline is listed on the draft agenda**, with a link. The Chair notes on the agenda whether a decision is sought or the item is for discussion or information, and circulates the draft agenda at the deadline. **(Proposed)**
- The Chair may group, order and time-box items, but **does not leave an on-time contribution off the agenda**. If an item cannot be reached, the agenda says which meeting it moves to and why.
- **Contributions circulated in advance take priority** over material presented for the first time in the meeting. Contributions on the same text are taken together.
- **Late or in-meeting material** is taken for information and discussion. It is decided at that meeting only if the WG agrees at the start of the meeting and nobody asks for more time to review it. Otherwise it goes to the next meeting.

Detail: [Setting the agenda](meetings/agenda.md).

## 3. The basis for comment disposition, and competing drafts or structures

- **Every contribution and comment gets a recorded outcome with a reason**: agreed, agreed with changes, revise and resubmit, merged with another contribution, not agreed, or deferred. The outcome goes in the minutes and on the issue. **(Proposed)**
- **The WG decides the outcome**, by consensus. **(Charter, App. A §3.1)** The editors may analyse a contribution and recommend an outcome, but they post that analysis on the issue before the meeting so the contributor can respond. Editors do not disposition a member's substantive contribution among themselves.
- **The contributor presents their own contribution** before the WG decides on it.
- **Competing drafts or structures** (including a new draft from the editors) are circulated by the deadline, taken on the same agenda item, and each author presents them on an equal footing. The WG then chooses one, combines them, or asks named people to merge them and bring the result back. If there is no consensus, the WG gives it more time or, as a last resort, decides by Supermajority Vote. **(Charter, App. A §3.1)**
- Comments received earlier on a contribution are carried forward. A new or restructured draft must show where earlier accepted changes and open contributions ended up.

Detail: [Review and disposition](contributions/review-and-disposition.md), [Editors](contributions/editors.md).

## 4. Who decides the base text for the working draft, and how it is recorded

- **The Working Group decides.** Once the WG approves a document as a Draft Deliverable, it "becomes the basis for all going forward work on that deliverable". **(Charter, App. A §4.1)**
- **Until the WG has agreed a baseline, no single draft is "the" text.** A draft prepared by the editors is a contribution like any other, and is decided by the WG.
- **The Chair records the decision**, with the exact version (issue, commit or dated document), in the minutes and on the issue. The current baseline is shown in one place in the repository, for example the specification's README. **(Proposed)**
- **The baseline changes only by WG decision**, by approving the updated working draft. In the repository, a Chair merges the spec branch into `dev` with the `wg-approved` label, then the new baseline is announced.

Detail: [The baseline and approval path](governance/baseline.md).

## 5. How the meeting agenda is set and amended

- **The Chair proposes the agenda** and circulates the draft 7 calendar days before the meeting and the final agenda 2 working days before. **(Proposed)**
- **The WG adopts it at the start of the meeting.** Any participant can ask for an item to be added, moved or removed. If nobody objects, the change is made. If someone objects, the Chair decides and the minutes record it.
- Meeting notice follows the Charter: at least 7 days for a teleconference (the first of a recurring series) and 30 days for an in-person meeting. **(Charter, App. A §3.3)**

Detail: [Setting the agenda](meetings/agenda.md), [The meeting cycle](meetings/cycle.md).

## 6. How and where feedback and comments are given

- **In the repository**: comments on the contribution's issue, review comments on a pull request, or a Review comment issue for specific text. Everyone can see and respond to them, and they are kept with the contribution. **(Proposed)**
- **Every review is hosted in a GitHub issue with a closing date.** Email is for notification only: it carries the link and the closing date, and asks for no replies. Comments sent by email are not considered.
- **At the closing date the issue is locked**, so no further comments can be added. The WG Chair, or the task force lead, then responds to each comment on the issue and records the outcome. See [Reviews and votes in GitHub issues](governance/review-issues.md).
- Comments written in a shared document (for example, Google Docs comments) are summarised on the issue before the meeting, so they are on the record.

Detail: [Where things live](github/overview.md).

## What the WG is asked to agree in January

1. The 7-day contribution deadline, and the rule for late items.
2. Every on-time contribution on the agenda; advance contributions before in-meeting material.
3. Recorded outcomes with reasons; editors recommend and the WG decides.
4. The WG decides and records the baseline; a new draft is a contribution until it is agreed.
5. The Chair proposes the agenda and the WG adopts it, with changes made if nobody objects.
6. Every review hosted in a GitHub issue with a closing date; email carries the link only; the issue is locked at the close and the Chair or lead responds to each comment.

Once agreed, the note is linked from `CONTRIBUTING.md` in `core-specifications`, and issue #56 can be closed.
