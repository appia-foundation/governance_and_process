---
sidebar_position: 1
title: Roles and Responsibilities
---

import {RoleCards, WhoDoesWhat} from '@site/src/components/Roles';
import {ProcessSteps} from '@site/src/components/GitFlow';

<Summary>

Every role has a colour, used throughout this section. Pick a role to see its responsibilities, what it may decide and what it may not.

</Summary>

<RoleCards only={['sc', 'pc', 'chair', 'vice', 'tf', 'editor', 'contrib', 'nonmember', 'admin']} />

## Who does what

Grouped by stage, from preparing a contribution to publication. Click a role to highlight its activities.

<WhoDoesWhat />

Only Steering and General Members that are Active Voting Members vote in a Supermajority Vote: one vote per Member, and active means taking part at least once in the last 3 months ([Project Charter §22.1](../governance/membership-agreement.md#pc-22-1)).

## Acting in more than one role

| Situation | What happens |
| --- | --- |
| A Chair, Vice Chair, task force lead or editor makes a contribution | Submitted and presented like any other, by the deadline |
| The Chair wants to argue for or against a proposal | They say so, and the Vice Chair runs that item |
| The editors produce their own draft or restructure | It is a contribution, decided by the WG ([The baseline](../governance/baseline.md#a-new-draft-from-the-editors)) |
| Anyone with merge or locking rights | Never uses them to advance their own contribution |

## How people are appointed {#how-people-are-appointed}

| Role | How appointed | Term | Source |
| --- | --- | --- | --- |
| Steering Committee participant | Designated by each Steering Member | Set by the Member | [PC §6.3](../governance/membership-agreement.md#pc-6-3) |
| Project Chairperson | Approved by the Steering Committee | Set by the Steering Committee | [PC §6.2](../governance/membership-agreement.md#pc-6-2) |
| WG Chair | Open nominations, then WG Approval | **2 years**, then nominations reopen **[TO CONFIRM]** | [App. A §1](../governance/membership-agreement.md#app-a-1) |
| WG Vice Chair | Open nominations, then WG Approval | **2 years**, then nominations reopen **[TO CONFIRM]** | Working practice |
| Task force lead | Nominated when the WG sets up the task force; WG decision | Life of the task force | Working practice |
| Editor | Open nominations for each specification; WG decision | Until the WG decides otherwise | Working practice |
| Repository Administrator | Appointed by the Project team | Ongoing | Working practice |

Every appointment is open to every WG Participant, and every appointment is recorded in the minutes and in the repository.

### How a Chair or Vice Chair is chosen

<ProcessSteps
  label="Appointing a Chair or Vice Chair"
  steps={[
    {title: 'Call for nominations', who: 'Chair or Vice Chair', text: 'Posted as an issue and emailed to the WG, at least 14 days before the term ends. Open to every WG Participant; self-nomination is welcome.'},
    {title: 'Nominees confirm', who: 'Nominees', text: 'Each nominee accepts on the issue, with a short statement.'},
    {title: 'One nominee', who: 'Working Group', text: 'A call for consensus, open at least 7 days, to approve the appointment.'},
    {title: 'More than one nominee', who: 'Working Group', text: 'An electronic vote of Active Voting Members, open at least 7 days.'},
    {title: 'Recorded', who: 'Chair', text: 'Result recorded in the minutes and in the repository. The new term starts.'},
  ]}
/>

- A Chair or Vice Chair who is standing again does not run their own election; the other officer, or the Project Chairperson, does **[TO CONFIRM]**.
- Electronic votes must be yes/no ballots ([App. A §3.3](../governance/membership-agreement.md#app-a-3-3)), so each nominee is put as a separate yes/no question. **[TO CONFIRM]** how the result is decided if more than one nominee, or none, reaches the Supermajority Vote threshold.

Current office holders are listed in each repository's `README.md`.
