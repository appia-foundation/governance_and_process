---
sidebar_position: 4
title: Contribution
---

## Contribution text (for any issue)

Until each repository has a Contribution issue form, paste this into a new issue titled `[Contribution] [short title]`.

```markdown
**Submitted to:** [Working Group / task force or ad hoc group name]
**Specification and clauses:** [e.g. 06 AI System Technical Requirements, clause 5]
**Baseline version:** [version, commit or branch and date the contribution is made against]
**Type:** Text change | Structural proposal | Candidate draft | Discussion paper | Review comment
**Action sought:** Decision | Discussion | Information
**Target meeting:** [date]
**Related contributions:** [#NN, and how this relates to them, or "none"]

## Summary
[What changes, in a few sentences.]

## Rationale
[Why the change is needed.]

## Proposed text
[Exact wording, a "current text / proposed text" table, or a link to the pull request.]

## Material
[Links to attached documents or the pull request.]

## Contribution rights
- [ ] I own this material, or have the right to contribute it under the Project Charter,
      and I have listed any other known copyright owners: [names or "none"]
```

## Issue form for repositories

For the repository administrator: save as `.github/ISSUE_TEMPLATE/contribution.yml` in each specification repository, and adjust the specification list. **[TO CONFIRM]**

```yaml
name: Contribution
description: Propose text, a structure or a draft for the Working Group to consider
title: "[Contribution] "
labels: ["contribution", "status:new"]
body:
  - type: markdown
    attributes:
      value: |
        Submit by the contribution deadline (7 calendar days before the meeting) if you want a decision.
        See the Governance and Process guide for how contributions are handled.
  - type: dropdown
    id: submitted-to
    attributes:
      label: Submitted to
      description: The group that will consider this contribution.
      options:
        - "Working Group"
        - "Task force: [name]"
        - "Ad hoc group: [name]"
        - "Other group (say which in the summary)"
    validations:
      required: true
  - type: dropdown
    id: spec
    attributes:
      label: Which specification?
      options:
        - "00 Core Specification (front cover and shared terms)"
        - "01 Typology of Objects of Conformity"
        - "02 Responsibilities and Interface Agreements"
        - "03 Organizational Risk Management"
        - "04 AI System Risk Management"
        - "05 Management System"
        - "06 AI System Technical Requirements"
        - "Not one specification's text (task force or WG work item)"
    validations:
      required: true
  - type: input
    id: clauses
    attributes:
      label: Clauses affected
      placeholder: e.g. 5, 5.2, Table 3, or "whole document"
    validations:
      required: true
  - type: input
    id: baseline
    attributes:
      label: Baseline version this is made against
      description: Version, commit or branch and date.
    validations:
      required: true
  - type: dropdown
    id: type
    attributes:
      label: Type
      options:
        - "Text change"
        - "Structural proposal"
        - "Candidate draft"
        - "Discussion paper"
    validations:
      required: true
  - type: dropdown
    id: action
    attributes:
      label: Action sought from the WG
      options:
        - "Decision"
        - "Discussion"
        - "Information"
    validations:
      required: true
  - type: input
    id: meeting
    attributes:
      label: Target meeting
      placeholder: e.g. 13 January 2027
  - type: textarea
    id: summary
    attributes:
      label: Summary and rationale
    validations:
      required: true
  - type: textarea
    id: text
    attributes:
      label: Proposed text, or link to the pull request or document
    validations:
      required: true
  - type: input
    id: related
    attributes:
      label: Related contributions
      placeholder: "#NN, or none"
  - type: checkboxes
    id: rights
    attributes:
      label: Contribution rights
      options:
        - label: I own this material or have the right to contribute it under the Project Charter, and I have disclosed any other known copyright owners
          required: true
```
