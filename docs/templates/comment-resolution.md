---
sidebar_position: 6
title: Comment Resolution Table
---

Use for a formal review of a whole draft, for example before WG approval. Keep it as a spreadsheet or a Markdown table in the repository, and circulate it with the revised draft. The columns follow the ISO commenting template ("Template for comments and secretariat observations"); see ISO's [commenting template guidelines](https://helpdesk-docs.iso.org/article/299-commenting-template-guidelines). The process is described in [Review and disposition](../contributions/review-and-disposition.md#comment-resolution-for-formal-reviews).

## Columns

| Column | Content |
| --- | --- |
| **ID** | Unique comment number, e.g. `06-ORG-001` (spec, commenter's organisation, number) |
| **Commenter** | Name and Member organisation |
| **Clause** | Clause, table or figure, e.g. `5.2`, `Table 3` |
| **Type** | `te` technical, `ed` editorial, `ge` general |
| **Comment** | What is wrong, unclear or missing, and why |
| **Proposed change** | Suggested wording, if any |
| **Proposed resolution** | `Accepted`, `Accepted in principle` (with how), `Not accepted` (with reason) |
| **Resolved by** | Editors (editorial) or WG (technical and general), with the meeting date |
| **Status** | Open, resolved, implemented |

## Template

```markdown
| ID | Commenter | Clause | Type | Comment | Proposed change | Proposed resolution | Resolved by | Status |
|---|---|---|---|---|---|---|---|---|
| 06-XYZ-001 | [name, org] | 5.2 | te | [comment] | [change] | Accepted in principle: [how] | WG, [date] | Implemented |
| 06-XYZ-002 | [name, org] | 3.1 | ed | [comment] | [change] | Accepted | Editors | Implemented |
```

## Rules

- Every comment gets a resolution and, if not accepted, a reason.
- Editors propose resolutions; the WG confirms all technical and general resolutions, and any editorial one a participant objects to.
- Commenters can respond to a proposed resolution before the WG confirms it.
- The final table is kept with the minutes of the meeting that approved it.
