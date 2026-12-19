---
sidebar_position: 2
title: Issues, Labels and Branches
---

## In short

An issue tracks each contribution from submission to decision through `status:` labels. Accepted changes reach the working draft by pull request into the spec branch, and the baseline by pull request into `dev`, merged by a Chair after WG approval. `main` changes only after Steering Committee Final Approval.

This summarises the workflow already set up in the `core-specifications` repository. Its `CONTRIBUTING.md`, `GOVERNANCE.md` and guides have the detail.

## Issue status

| Label | Meaning | Who sets it |
| --- | --- | --- |
| `status:new` | Raised; awaiting triage | Automatic |
| `status:editor-review` | Being looked at by the editors, or being revised | Editors |
| `status:needs-wg-decision` | On, or waiting for, the WG agenda | Editors or Chair |
| `status:accepted` | Agreed by the WG; a pull request will implement it | Chair or editors, after the decision |
| `status:not-accepted` | Considered and not accepted; closed with the reason | Chair or editors, after the decision |
| `status:blocked` | Waiting on something else | Editors |

Proposed addition: a `contribution` label, and a `late` label for items submitted after the deadline. **[TO CONFIRM]**

A decision label is only set after a WG decision, and the issue carries a comment with the decision, date and link to the minutes.

## Branches

| Branch | What it holds | Who merges |
| --- | --- | --- |
| `spec/NN-<name>` | The **working draft** of one specification | Its editors |
| `cross/<topic>` | A change touching several specifications | The editors involved |
| `dev` | The **baseline**: WG-approved text only | WG Chairs, with `wg-approved` |
| `main` | Final Deliverables only | WG Chairs, with `wg-approved` and `sc-approved` |

## From contribution to baseline

1. **Contribution issue** opened, linked to a pull request into the spec branch if it proposes text.
2. **Decision** at the WG; issue labelled and commented.
3. **Editors implement** the decision on the spec branch, in a pull request that says "Implements #NN" or "Closes #NN". The contributor reviews it.
4. **Request WG approval**: when the working draft should become the new baseline, the editors open a Request WG approval issue and a pull request from the spec branch into `dev`.
5. **WG approves**; a Chair records the date, applies `wg-approved` and merges.
6. **Announce** the new baseline version.

## Pull requests from contributors

A contributor who is not an editor can propose exact text by opening a pull request into the spec branch. It is reviewed like any contribution. Merging it into the spec branch implements a decision; it does not make the decision. The editors do not merge a contributor's substantive pull request until the WG has agreed it.

## Reviewing on GitHub

- Comment on specific lines of a pull request using **Files changed**.
- Use **suggested changes** for small wording fixes; the author can accept them in one click.
- Use **Request changes** only for something you would object to in the meeting, and say why.
- Resolve a conversation only when the person who raised it is content, or the WG has decided.
