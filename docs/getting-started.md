---
sidebar_position: 1
title: Getting Started
---

## In short

Appia Working Groups (WGs) develop specifications by consensus. Consensus is only legitimate if every participant can see what is proposed, has time to review it, and gets a fair hearing before a decision is taken. This guide defines one process for doing that across every Appia WG, task force and editing team.

It operationalises the governance in the [Working Group Charter](governance/membership-agreement.md#working-group-charter), Appendix A (Traditional Mode Governance), and specifies working conventions where the Charter is silent. Each rule states its source: **(Charter)** for a binding provision, **[TO CONFIRM]** for a proposal awaiting WG adoption.

If you are here because of `core-specifications` issue #56, [Points to confirm](reference/open-points.md) maps each of its questions to the section that answers it.

## Conventions

The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", "NOT RECOMMENDED", "MAY", and "OPTIONAL" in this guide are to be interpreted as described in BCP 14 ([RFC 2119](https://www.rfc-editor.org/rfc/rfc2119), [RFC 8174](https://www.rfc-editor.org/rfc/rfc8174)) when, and only when, they appear in all capitals, as shown here.

Defined terms such as Contribution, Consensus, Draft Deliverable and Active Voting Member have the meanings given in the [Membership Agreement Package](governance/membership-agreement.md) and the [Glossary](reference/glossary.md). Dates use the UK format; meeting times are given in UTC.

## Who this is for

- **Participants** in any Appia WG, task force or ad hoc group who propose, review or comment on specification text.
- **Editors**, who maintain a specification's working draft and implement WG decisions.
- **WG Chairs, Vice Chairs and Task Force Leads**, who run meetings, set agendas, assess consensus and merge approved changes.
- **The Steering Committee**, which gives Final Approval and hears appeals.

Responsibilities for each role are in [Roles and Responsibilities](roles/index.md).

## The rules

1. **Work proceeds from an approved baseline.** The WG approves the text that work proceeds from; once approved as a Draft Deliverable it is "the basis for all going forward work" ([Appendix A §4.1](governance/membership-agreement.md#app-a-4-1)) **(Charter)**. Contributions MUST identify the baseline version they modify. See [The baseline](governance/baseline.md).
2. **A new draft is a contribution, whoever writes it.** A restructured or rewritten draft, from the editors, a Member or a task force, MUST be proposed to the WG like any other contribution and MUST NOT replace the baseline until the WG approves it.
3. **Contributions are registered in the repository.** Every contribution MUST be registered as a GitHub issue using the Contribution form, giving it an identifier, author, timestamp and audit trail. See [Submitting a contribution](contributions/submitting.md).
4. **Contributions are circulated before they are decided.** Contributions for discussion at a meeting, including any that seek a decision, MUST be submitted by the contribution deadline: 7 calendar days before the meeting **[TO CONFIRM]**. The WG MUST NOT decide on material that was not circulated by the deadline unless no participant objects. See [The meeting cycle](meetings/cycle.md).
5. **Every on-time contribution is on the agenda.** The Chair MAY sequence, group or time-box items, but MUST NOT omit an on-time contribution without stating where it moves to and why. See [Setting the agenda](meetings/agenda.md).
6. **Contributors present their own proposals.** Analysis of a contribution MUST happen on the issue or in the meeting, where the contributor can respond. Editors MAY recommend an outcome but MUST NOT disposition a Member's substantive contribution among themselves. See [Editors](roles/editors.md).
7. **The WG decides, not individuals.** The Chair assesses Consensus: general agreement and the absence of sustained opposition ([Project Charter §22.5](governance/membership-agreement.md#pc-22-5)). Where Consensus cannot be reached, the WG decides by Supermajority Vote ([Appendix A §3.1](governance/membership-agreement.md#app-a-3-1)) **(Charter)**. See [Decision-making](governance/decision-making.md).
8. **Every comment receives a recorded disposition.** Each contribution and comment MUST receive an outcome and, if not accepted, a reason. See [Review and disposition](contributions/review-and-disposition.md).
9. **Reviews and votes are hosted in GitHub issues.** Reviews, calls for consensus and electronic votes MUST be held in an issue with a stated closing time. Email carries the link only; comments received by email are not considered. At the close the issue is locked and the Chair or Task Force Lead MUST respond to each comment. See [Reviews and votes in GitHub issues](governance/review-issues.md).
10. **If it is not recorded, it was not decided.** Each decision MUST be recorded in the minutes and on its GitHub issue. Draft minutes SHOULD be circulated within 2 working days **[TO CONFIRM]**. See [Minutes and decision records](meetings/minutes.md).
11. **Procedural concerns are raised openly and can be appealed.** Concerns SHOULD be raised with the Chair first. A formal appeal on procedural grounds, including lack of due process, MAY be made in writing to the Steering Committee within 30 days ([Appendix A §3.2](governance/membership-agreement.md#app-a-3-2)) **(Charter)**.

## Reading path

| If you want to… | Read |
| --- | --- |
| Understand who decides what | [Governance structure](governance/structure.md), then [Decision-making](governance/decision-making.md) |
| Know your own responsibilities | [Roles and Responsibilities](roles/index.md) |
| Submit or review a contribution | [Contributions overview](contributions/overview.md), [Submitting](contributions/submitting.md), [Review and disposition](contributions/review-and-disposition.md) |
| Run or prepare for a meeting | [The meeting cycle](meetings/cycle.md), [Setting the agenda](meetings/agenda.md), [Running the meeting](meetings/running.md), [Minutes](meetings/minutes.md) |
| Run a review or vote outside a meeting | [Reviews and votes in GitHub issues](governance/review-issues.md) |
| Use the repositories | [Where things live](github/overview.md), [GitHub quick reference](github/how-to.md), [Issues, labels and branches](github/workflow.md) |
| Check the binding text | [Membership Agreement Package](governance/membership-agreement.md), [Sources and rule map](reference/sources.md) |

## Where the rules come from

Where documents conflict, they take precedence in this order ([Membership Agreement §3](governance/membership-agreement.md#ma-3)):

| Order | Document | Status |
| --- | --- | --- |
| 1 | [Membership Agreement](governance/membership-agreement.md#membership-agreement) | Executed by each Member |
| 2 | [Project Charter](governance/membership-agreement.md#project-charter) | Executed |
| 3 | [Working Group Charter](governance/membership-agreement.md#working-group-charter), including [Appendix A](governance/membership-agreement.md#appendix-a-traditional-mode-governance) | Executed |
| 4 | Policies and procedures approved by the Steering Committee ([Project Charter §6.7](governance/membership-agreement.md#pc-6-7)) | As approved |
| 5 | **This guide**, once adopted | Draft |
| 6 | Repository files such as `GOVERNANCE.md` and `CONTRIBUTING.md` | Working practice |

This guide does not amend the Charter. Clause references are to the Appia Membership Agreement Package (JDF v6.0, APPIA 1.0, 2 April 2026), reproduced in full and available for [download](governance/membership-agreement.md). If an executed agreement differs, the executed text controls. Comparable practice in other standards bodies is summarised in [Sources and rule map](reference/sources.md).

## How this guide is adopted

1. The draft is circulated to WG participants and specification editors as a contribution in its own right, in a [review issue](governance/review-issues.md).
2. Comments are dispositioned like any other contribution.
3. The WG approves it by Consensus and records the decision. The Steering Committee MAY then approve it as a binding procedure under [Project Charter §6.7](governance/membership-agreement.md#pc-6-7) **[TO CONFIRM]**.
4. The draft banner is removed and each repository's `CONTRIBUTING.md` links here.

Open items are listed on [Points to confirm](reference/open-points.md).
