---
sidebar_position: 1
title: Working in GitHub
sidebar_label: Overview
---

import {IssueToBaseline, BranchModel} from '@site/src/components/GitFlow';

<Summary>

GitHub is the record. Every contribution, comment, decision, working draft and baseline lives in the repository, so everyone sees the same thing and there is a trail of who proposed what, when, and what was decided. Email and chat are only for pointing people to it.

</Summary>

Everything can be done in the browser. If you are new to GitHub, see the [GitHub Quick Reference](how-to.md) and practise in the [Member Test Repository](member-test-repository.md).

## From issue to baseline

<IssueToBaseline />

Nothing substantive reaches the baseline without a WG decision. Discussion that does not lead to a text change ends at step 2, with the outcome recorded on the issue.

## Branches

<BranchModel />

| Branch | Holds | Who merges |
| --- | --- | --- |
| Task force or specification branch, e.g. `spec/01-…` | Work in progress for one specification or task force | Its editors or task force lead |
| `dev` | The **baseline**: WG-approved text only | **Chair or Vice Chair only**, after WG approval with no objections |
| `main` | Published Final Deliverables | Chair or Vice Chair, after Steering Committee Final Approval |

## Issue forms

Every specification and task force repository has issue forms: **Issues → New issue**, then pick the form. Use **Contribution** for anything the WG is to decide. The full list, and which repository has which, is in [Contributions overview](../contributions/overview.md#issue-forms-in-every-repository).

## Repositories

| Repository | Holds |
| --- | --- |
| `core-specifications` | The Appia core specifications, their issues, pull requests and project board |
| `TF-Conformity-Assessment` | The Conformity Assessment task force's documents and issues |
| `Appia_Working_Group_Procedures` | The WG procedures that this guide explains |
| `governance_and_process_guidelines` | This guide |
| [`member-test-repository`](member-test-repository.md) | A sandbox to practise issues, pull requests and reviews |

Specification repositories are **private** until the Project decides to make them public ([Project Charter §14](../governance/membership-agreement.md#pc-14)).

## Which tool for what

| I want to… | Use |
| --- | --- |
| Propose a change, structure or draft | A **Contribution** issue, with a document or pull request |
| Comment on a contribution or on text | The **issue** or the **pull request**, not email |
| Propose exact wording | A **pull request**, or suggested changes on an existing one |
| Review, object or vote by a deadline | The **Review** or **Vote** issue the Chair opens |
| Find decisions | The minutes, and the decision comment on each issue |
| Tell people something is ready | The WG mailing list or channel, **with a link** |

If you comment in a linked Word or Google document, summarise your comments on the issue before the meeting.
