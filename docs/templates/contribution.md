---
sidebar_position: 4
title: Contribution
---

## Contribution text (for any issue)

If a repository does not have the Contribution form yet, paste this into a new issue titled `[Contribution] [short title]`.

```markdown
**Which specification?** [e.g. 06 AI System Technical Requirements]
**Section being updated:** [e.g. Section 5, Requirements]

## Summary and rationale
[What changes and why. Include the baseline version you are working from.]

## Proposed text, or link to the material
[Exact wording, or a link to the document or pull request.]

**Related contributions:** [#NN, or none]
**Type of change:** Substantive | Editorial | Not sure
```

## Issue form for repositories

The form used in `core-specifications`, at `.github/ISSUE_TEMPLATE/contribution.yml`. To reuse it in another repository, change the specification list. The routing workflow there assigns each specification's lead from `.github/spec-editors.yml`.

```yaml
name: Contribution
description: Submit a contribution to a Core Specification, for circulation to Working Group members
title: "[Contribution] "
labels: ["contribution"]
body:
  - type: markdown
    attributes:
      value: |
        - Contributions for discussion must be submitted at least **7 calendar days before the meeting**, so they can be circulated to members.
        - Make your contribution against the **current baseline** of the specification, and say which version in the summary.
        - Once submitted, this issue is circulated to the Working Group for review. Members comment here, not by email.

        How contributions are handled: [Specification Collaboration and Governance guide](https://appia-foundation.github.io/governance_and_process_guidelines/docs/contributions/submitting)
  - type: dropdown
    id: spec
    attributes:
      label: Which specification?
      description: The specification's lead is assigned automatically.
      options:
        - "01 Typology of Objects of Conformity"
        - "02 Responsibilities and Interface Agreements"
        - "03 Organizational Risk Management"
        - "04 AI System Risk Management"
        - "05 Management System"
        - "06 AI System Technical Requirements"
    validations:
      required: true
  - type: input
    id: section
    attributes:
      label: Section being updated
      placeholder: e.g. Section 5, Requirements
    validations:
      required: true
  - type: textarea
    id: summary
    attributes:
      label: Summary and rationale
      description: What changes and why. Include the baseline version you are working from.
    validations:
      required: true
  - type: textarea
    id: proposal
    attributes:
      label: Proposed text, or link to the material
      description: Paste the wording, or attach or link a document (Word, PDF or Google Doc) or pull request.
    validations:
      required: true
  - type: input
    id: related
    attributes:
      label: Related contributions
      placeholder: "#NN, or none"
  - type: dropdown
    id: changetype
    attributes:
      label: Type of change
      description: Editorial means typos, formatting or links, with no change to meaning, requirements or terms.
      options:
        - "Substantive (changes meaning, a requirement or a term)"
        - "Editorial (no change to meaning)"
        - "Not sure"
    validations:
      required: true
```
