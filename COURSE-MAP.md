# GitHub Copilot Advanced Lab - course map

Two virtual mornings, **9:00 AM-12:00 PM Eastern Time (ET)** each.
[Day 1 handout](labs/level2-starter-kit.md) · [Day 2 handout](labs/level3-agents-and-pipeline.md)

**Before Day 1:** Open the [original advanced lab](https://github.com/pradofernando/CMS-Copilot-Advanced-lab/tree/main),
then [fork, clone and open the root](README.md#fork-and-open-the-lab). Choose
one track. On `main`, confirm that [Kit tracker starts at 0 of 7](README.md#check-an-existing-day-1-copy).

**Before Day 2:** [Save your Day 1 work](README.md#save-your-work). [Test your fork](README.md#test-your-fork-before-day-2).
If the kit is incomplete, [use the checkpoint](README.md#fell-behind).

![Day 1: 0 to 4 kit items, then test Withdraw. Day 2: add two agents and the pipeline for 7 of 7.](docs/images/guide-checkpoints.png)

| Time (ET) | Level 2 - Intermediate, Day 1 | Level 3 - Advanced, Day 2 |
| --- | --- | --- |
| 9:00 | Welcome and setup | Recap and catch-up |
| 9:10 | How customization fits together | Custom agents and tool limits |
| 9:35 | Custom instructions in depth | |
| 9:40 | | Lab: reviewer and test writer |
| 9:45 | | Step 1: read-only CMS Reviewer |
| 9:52 | | Step 2: Test Writer and handoff |
| 10:00 | | Step 3: review, hand off, test |
| 10:05 | Break | Check the result |
| 10:10 | | Break |
| 10:15 | Agent skills | |
| 10:20 | | Advanced agent mode |
| 10:40 | | Pipeline: prepare your fork and check Actions access |
| 10:45 | Lab: build a team starter kit | See what build-only misses (`-DskipTests`) |
| 10:48 | Step 1: repo-wide rules | |
| 10:50 | | Extend `ci.yml`, publish to your fork (`git push -u origin HEAD`) and open a pull request to its `main` |
| 10:58 | Step 2: Java or Python rules, plus TypeScript | |
| 11:00 | | Change `PENDED` to `PENDNG` on line 14 and check locally |
| 11:05 | | Require the `ci` check on your fork's default branch |
| 11:08 | Step 3: add-endpoint skill | |
| 11:10 | | Publish the typo, see the block, restore `PENDED` and publish again (`git push -u origin HEAD` each time) |
| 11:15 | | Who decides whether to merge? |
| 11:16 | Step 4: verify in a fresh chat | |
| 11:20 | | GitHub.com after migration |
| 11:25 | Show-and-tell | Questions and answers |
| 11:40 | Questions and answers | |
| 11:45 | | Next steps |
| 12:00 | Close | Close |

**Following without a fork?** [Clone without a fork](README.md#clone-without-a-fork)
or [download a ZIP](README.md#download-a-zip). Run the local exercises and watch
the instructor demonstrate the pull request and required check.
