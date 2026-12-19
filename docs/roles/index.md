---
sidebar_position: 1
title: Roles and Responsibilities
---

## In short

Everyone in an Appia Working Group has a defined role. This section sets out, for each one, what they are responsible for, what they may decide, and what they may not. It combines the binding rules in the [Membership Agreement Package](../governance/membership-agreement.md) with the working practice in this guide. Where the Charter is silent and a responsibility is a proposal, it is marked **[TO CONFIRM]**.

## The roles

| Role | In one line | Page |
| --- | --- | --- |
| **Steering Committee** | Governs the Project, gives Final Approval and hears appeals | [Steering Committee and Project Chairperson](steering-committee.md) |
| **Project Chairperson** | Leads the Steering Committee and publishes Final Deliverables | [Steering Committee and Project Chairperson](steering-committee.md#project-chairperson) |
| **WG Chair** | Runs the Working Group: notice, agenda, consensus, decisions, merges | [WG Chair](wg-chair.md) |
| **WG Vice Chair** | Deputises for the Chair and shares the workload | [WG Vice Chair](vice-chair.md) |
| **Task Force Lead** | Runs a task force or ad hoc group and reports its output to the WG | [Task Force Leads](task-force-leads.md) |
| **Editor** | Maintains a specification's text and implements WG decisions | [Editors](editors.md) |
| **Contributor / Participant** | Submits, reviews and comments on contributions, and takes part in decisions | [Contributors and Participants](contributors.md) |
| **Non-member** | Gives feedback or takes part when the WG allows, under the Non-Member Agreement | [Contributors and Participants](contributors.md#non-members) |
| **Repository Administrator** | Maintains the repositories, forms, labels and automation | [Repository Administrator](repository-administrator.md) |

One person can hold more than one role, for example a WG Chair who is also a contributor. When that happens, they say which role they are acting in. See [Acting in more than one role](#acting-in-more-than-one-role).

## Who does what

**R** = responsible for doing it. **A** = accountable: decides or signs off. **C** = consulted. **I** = informed.

| Activity | Contributor | Editor | TF Lead | Vice Chair | WG Chair | Steering Committee | Repo Admin |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Submit a contribution by the deadline | **R** | C | I | I | I | | |
| Triage contributions and assign them | I | **R** | **R** (TF items) | C | **A** | | |
| Prepare editors' analysis of a contribution | C | **R** | C | | I | | |
| Issue meeting notice and set the agenda | C | C | **R** (TF meetings) | C | **A/R** | | |
| Run the meeting and judge consensus | C | C | **R** (TF meetings) | R (when deputising) | **A/R** | | |
| Record decisions in minutes and on issues | I | R | **R** (TF) | R | **A** | | |
| Implement agreed changes in the working draft | C | **R** | | | **A** | | |
| Open, close and lock a review issue; respond to comments | C | C | **R** (TF reviews) | R | **A/R** | | |
| Call and count an electronic vote | Votes (if eligible) | | | R | **A/R** | | |
| Approve the baseline (Draft Deliverable) | C | C | | C | **A** (for the WG) | | |
| Merge into `dev` after WG approval | | C | | R | **A/R** | | C |
| Present a WG Approved Deliverable for Final Approval | | | | | R | **A** | |
| Final Approval and publication | | | | | C | **A** | R |
| Hear an appeal on procedure | Raises it | | | | C | **A** | |
| Maintain forms, labels, access and automation | | C | C | | C | | **R** |

"Contributor" includes any WG Participant. Only Steering and General Members that are Active Voting Members vote in a Supermajority Vote ([Project Charter §22.1](../governance/membership-agreement.md#pc-22-1)).

## Acting in more than one role

- A Chair, Vice Chair, Task Force Lead or Editor who makes a contribution submits it like any other contributor, by the deadline, and presents it in the meeting.
- When a Chair wants to argue for or against a proposal, they say so and, where possible, ask the Vice Chair to run that item.
- An Editor's own draft or restructure is a contribution, decided by the WG. See [The baseline](../governance/baseline.md#a-new-draft-from-the-editors).
- Nobody uses a role's permissions (for example merge rights or locking an issue) to advance their own contribution.

## How people are appointed

| Role | How appointed | Source |
| --- | --- | --- |
| Steering Committee participants | Designated by each Steering Member | [Project Charter §6.3](../governance/membership-agreement.md#pc-6-3) |
| Project Chairperson | Approved by the Steering Committee | [Project Charter §6.2](../governance/membership-agreement.md#pc-6-2) |
| WG Chair | Designated by the WG; replaced with WG Approval | [Appendix A §1](../governance/membership-agreement.md#app-a-1) |
| WG Vice Chair | Designated by the WG, as for the Chair **[TO CONFIRM]** | Working practice |
| Task Force Lead | Appointed by the WG when it sets up the task force, and recorded in the minutes **[TO CONFIRM]** | Working practice |
| Editor | Designated by the WG for each specification, and recorded in the minutes **[TO CONFIRM]** | Working practice |
| Repository Administrator | Appointed by the Project team | Working practice |

Current office holders are listed in each repository (for the core specifications, `README.md` and `docs/roles-and-contacts.md` in `core-specifications`).
