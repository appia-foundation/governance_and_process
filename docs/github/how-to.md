---
sidebar_position: 2
title: GitHub Quick Reference
---

<Summary>

Every task can be done in GitHub's web interface. Jump to the one you need:

</Summary>

| I want to… | Go to |
| --- | --- |
| Submit a contribution, comment on text or ask a question | [Raise an issue using a template](#raise-an-issue-using-a-template) |
| Reply to a contribution | [Comment on an issue](#comment-on-an-issue) |
| Comment or vote in a review | [Respond to a review or vote](#respond-to-a-review-or-vote) |
| Suggest exact wording | [Propose a change to the baseline text](#propose-a-change-to-the-baseline-text) |
| Review someone's proposed wording | [Review a pull request](#review-a-pull-request) |
| Find what is on the next agenda | [Find things](#find-things) |
| Maintain a specification (editors) | [For editors](#for-editors) |

Every repository has **issue templates** (forms) for contributions, comments, questions, reviews and votes: **Issues → New issue**. See [Issue forms in every repository](../contributions/overview.md#issue-forms-in-every-repository).

New to GitHub? GitHub's 15-minute [Hello World](https://docs.github.com/en/get-started/using-github/hello-world) covers branches, commits and pull requests, and the [Member Test Repository](member-test-repository.md) lets you practise safely.

:::tip Button names change
GitHub revises its UI periodically, so labels may differ slightly from those given here. Each section links to GitHub's own documentation for that task.
:::

## Before you start

1. **Create a GitHub account** if you do not have one, at [github.com/signup](https://github.com/signup). Use your work email.
2. **Ask for access.** Send your GitHub username to the repository administrator, who will add you to the right team. You will get an email invitation: accept it.
3. **Set your notifications** so you are not flooded. Open the repository, click **Watch** (top right), and choose **Participating and @mentions**.
4. **Practise** (optional) in the [Member Test Repository](member-test-repository.md), the Appia sandbox.

## Terminology

| Term | Meaning in this process |
| --- | --- |
| **Repository** ("repo") | The version-controlled project: specification source, issues and full change history. |
| **Issue** | A numbered page for one topic: a contribution, a comment, a question or a request. Everyone can see it and comment on it. |
| **Issue form** | A structured template used when opening an issue; its fields drive labels and assignment. |
| **Branch** | An independent line of development. Each specification has a working branch; `dev` holds approved text and `main` releases. |
| **Baseline** | The version of the text the Working Group has agreed to work from. See [The baseline](../governance/baseline.md). |
| **Commit** | A saved change, with a short message saying what changed and why. |
| **Pull request** ("PR") | A proposal to move changes from one branch into another. It shows exactly what would change, line by line, and people can comment on it before anything is accepted. |
| **Merge** | Accepting a pull request, so its changes become part of the target branch. |
| **Label** | A coloured tag on an issue or pull request, such as `status:needs-wg-decision`, showing what it is and where it is in the process. |
| **@mention** | Typing `@` and someone's GitHub username in a comment notifies them. |

## For everyone

### Raise an issue using a template

Use this to submit a contribution, comment on the text, ask a question, or raise anything else.

1. Open the repository and click the **Issues** tab near the top.
2. Click the green **New issue** button.
3. You will see a list of templates (for example Contribution, Review comment, General question). Choose the one that fits and click it (or **Get started** next to it).
4. Fill in the form. Fields marked with a red asterisk are required. If the template has a dropdown for the specification, choose the right one: the labels and the right editors follow automatically.
5. To attach a document, drag and drop it into a text box, or paste a link to it (for example a shared Word or Google document). Say which version you are proposing.
6. Click **Create** (on some screens, **Submit new issue**).

Your issue now has a number, for example **#61**. Use that number whenever you refer to it ("see #61"). Then send a short email to the Working Group list with the link, if the process asks for it.

GitHub help: [Creating an issue](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue).

### Comment on an issue

1. Open the issue (Issues tab, then click its title).
2. Scroll to the box at the bottom, **Add a comment**.
3. Type your comment. To notify someone, type `@` and their username. To refer to another issue, type `#` and its number.
4. Click **Comment**.

Keep comments on the issue rather than in email, so everyone sees the same discussion.

### Respond to a review or vote

When the Chair or a task force lead emails a link to a **Review** or **Vote** issue:

1. Click the link and read the material it points to.
2. Check the **closing date** at the top of the issue.
3. Post your comment in the box at the bottom and click **Comment**. One comment per point, saying whether it is a comment or an objection. For a vote, post one comment: **[Member organisation]: Yes** or **[Member organisation]: No**.
4. Do not reply to the email with your comment: only comments on the issue are considered.

After the closing date the issue is **locked** and you can no longer comment. The Chair or lead then replies to each comment on the issue.

### Propose a change to the baseline text

Use this when you want to suggest exact wording. You do not need to be an editor: GitHub keeps your change separate until the Working Group agrees it.

1. **Raise a Contribution issue first** (see above), so your proposal has a number and is on the record.
2. Open the repository's **Code** tab.
3. **Choose the right branch.** Click the branch dropdown (top left, it usually says `main` or `dev`) and choose the working branch for the specification, for example `spec/06-...`. Check the README or ask an editor if you are not sure which branch holds the baseline.
4. Click through the folders to the specification file, for example `specs/06-.../spec.md`, and click the file name.
5. Click the **pencil icon** (Edit this file), top right of the file.
6. Make your change in the editor. Change only what you are proposing.
7. Click the **Preview** tab to check how it looks.
8. Click **Commit changes...** (or **Propose changes**).
9. In the box that opens:
   - Write a short **commit message**, for example "Spec 06 clause 5.2: clarify logging requirement".
   - Choose **Create a new branch for this commit and start a pull request**. Never commit directly to the baseline branch.
   - Click **Propose changes**.
10. On the next screen, check that **base** is the specification's branch (the one you chose in step 3). Then add a title and description. In the description, write `Contribution #61` (your issue number), so the two are linked.
11. Click **Create pull request**.

If you do not have permission to write to the repository, GitHub makes a personal copy (a "fork") for you at step 5 and the steps are otherwise the same.

Your pull request does **not** change the agreed text. It is a proposal. The Working Group decides on it, and an editor or Chair merges it only after that decision.

GitHub help: [Editing files](https://docs.github.com/en/repositories/working-with-files/managing-files/editing-files).

### Review a pull request

1. Open the **Pull requests** tab and click the pull request.
2. Click the **Files changed** tab. Removed text is shown in red, added text in green.
3. To comment on a line, hover over it and click the blue **+**. Type your comment and click **Start a review** (or **Add single comment**).
4. To suggest exact wording, click the **suggestion** icon (a small page with plus and minus signs) in the comment box, then edit the text it shows. The author can accept it with one click.
5. When you have finished, click **Review changes** (top right), write a summary, and choose:
   - **Comment** for general feedback,
   - **Approve** if you support it,
   - **Request changes** only for something you would object to in the meeting, with your reason.
6. Click **Submit review**.

GitHub help: [Pull request reviews](https://docs.github.com/en/pull-requests/reference/pull-request-reviews).

### Find things

- **Issues for one specification:** on the Issues tab, click **Labels** and choose the specification's label.
- **What the WG will decide next:** filter by the `status:needs-wg-decision` label, or use the project board if the repository has one.
- **Search:** type in the search box on the Issues tab, for example a word from the title or an issue number.

## For editors

Editors do everything above, plus the following. See also [what editors may and may not do](../roles/editors.md).

### Edit your specification's working draft

1. Open the **Code** tab and switch to **your specification's branch** using the branch dropdown.
2. Open the file and click the **pencil icon**.
3. Make the change. Keep each commit to one decision or one tidy-up, so it is easy to review.
4. Click **Commit changes...**, write a message that says what changed and why (for example "Implements #61, as agreed 13 January"), choose **Commit directly to the spec/... branch**, and click **Commit changes**.

Only commit directly to your own specification's branch, and only for editorial changes or changes the WG has agreed.

### Keep your branch up to date

When approved work from other specifications has been merged, bring it into your branch so you are not working on an old copy.

1. **Pull requests** tab, then **New pull request**.
2. Set **base** to your spec branch and **compare** to the branch that holds approved text (for example `dev`).
3. If GitHub says there is nothing to compare, you are up to date. Otherwise click **Create pull request**, then **Merge pull request**.

### Handle a contributor's pull request

- Read it in **Files changed** and post your analysis as a comment before the meeting.
- Do **not** merge a substantive change until the WG has agreed it. After the decision, merge it (or make the agreed version yourself) and say so on the issue.
- If two people changed the same lines, GitHub reports a **conflict**. Click **Resolve conflicts**, choose the text to keep, then **Mark as resolved** and **Commit merge**. Ask in a comment if you are unsure.

### Triage issues

- Open the issue and click the gear next to **Labels** on the right to change its status label.
- Click the gear next to **Assignees** to assign it.
- Record any WG decision in a comment, with the date and a link to the minutes.

### Run a review or vote (Chairs and task force leads)

1. **Issues** tab, **New issue**, choose the **Review** or **Electronic vote** template (or use the text on [Review and vote issues](../templates/review-issue.md)).
2. Fill in the material, the question and the **closing date and time**. Click **Create**.
3. Email the WG list with the link (emails E4 or E5).
4. At the closing time, post the closing comment, then in the right-hand sidebar click **Lock conversation** and confirm. Participants can no longer comment; you still can.
5. Reply to each comment, post the outcome, change the label, and click **Close issue**.

GitHub help: [Locking conversations](https://docs.github.com/en/communities/moderating-comments-and-conversations/locking-conversations).

### Ask the WG to approve the working draft as the new baseline

1. Make sure your branch is up to date (above).
2. Open a **Request WG approval** issue (if the repository has that template), saying what the WG is asked to approve.
3. Open a pull request from your spec branch into the approved-text branch (for example `dev`), and link the issue.
4. Add it to the WG agenda. After the WG approves, a Chair applies the approval label and merges. Do not merge it yourself.

## Formatting text

Specification text is written in Markdown: plain text with a few symbols for formatting.

| You type | You get |
| --- | --- |
| `# Heading`, `## Subheading` | Headings |
| `**bold**` | **bold** |
| `*italic*` | *italic* |
| `- item` | A bulleted list |
| `1. item` | A numbered list |
| `[link text](https://example.com)` | A link |
| `#61` | A link to issue 61 |
| `@username` | A notification to that person |

GitHub help: [Basic writing and formatting syntax](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax).

## Learn more

| Resource | What it covers |
| --- | --- |
| [Hello World](https://docs.github.com/en/get-started/using-github/hello-world) | 15-minute tutorial: repository, branch, commit, pull request, merge |
| [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow) | How branches and pull requests fit together |
| [Creating an issue](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue) | All the ways to open an issue, including from a template |
| [Editing files](https://docs.github.com/en/repositories/working-with-files/managing-files/editing-files) | Editing in the browser and proposing changes |
| [Pull request reviews](https://docs.github.com/en/pull-requests/reference/pull-request-reviews) | Commenting, suggesting and approving |
| [GitHub Skills](https://skills.github.com/) | Free interactive courses, including Introduction to GitHub and Reviewing pull requests |

Stuck? Open a General question issue, or contact the repository administrator.
