# GitHub Copilot Advanced Lab

**Two virtual mornings for Centers for Medicare & Medicaid Services (CMS) developers** · **9:00 AM–12:00 PM Eastern Time (ET)** each day

You'll use GitHub Copilot to add a feature to the **Prior Authorization Tracker**.
On Day 1, teach Copilot how your team writes code. On Day 2, give a reviewer and
a test writer separate jobs, then see how a failing check can block a merge.
The app runs on your computer. You don't need a previous lab, a cloud deployment or a database server.

**Original course repository:** [pradofernando/CMS-Copilot-Advanced-lab · main](https://github.com/pradofernando/CMS-Copilot-Advanced-lab/tree/main) · [Which branch should I use?](#which-branch-should-i-use)

**First time here?** [Check your tools](#before-the-call) → [Follow the five steps](#fork-and-open-the-lab) → [Check your screen](#check-your-screen).

**Need a different route?** [Clone with VS Code](#clone-with-vs-code) · [Clone without a fork](#clone-without-a-fork) · [Download a ZIP](#download-a-zip)

**Already in class?** [Day 1 handout](labs/level2-starter-kit.md) · [Day 2 handout](labs/level3-agents-and-pipeline.md) · [Course map](COURSE-MAP.md) · [Manual setup](#manual-setup) · [Fell behind](#fell-behind) · [Troubleshooting](#troubleshooting)

> **Training only - synthetic data.** All names, cases, member IDs, provider numbers
> and services are fictional. This is a public lab, not a clinical system. Never
> put real personal or health information, credentials or internal code in a prompt,
> screenshot, log, commit or pull request.

## Before the call

Start on **`main`**. Before the first exercise, **Kit tracker should show 0 of 7 done**.
**Level 2 is Day 1. Level 3 is Day 2.** You don't need to complete another course
first. Save `level2-complete` for Day 2 if you need to catch up. Allow time for
the first dependency downloads.
[Test your fork before Day 2](#test-your-fork-before-day-2).

### Everyone needs

- A GitHub account with access to GitHub Copilot. Sign in to the same account in
  [Visual Studio Code (VS Code)](https://code.visualstudio.com/) and on GitHub.
  Open Chat in VS Code and check that you can send a message.
- [Git](https://git-scm.com/downloads) and [Node.js](https://nodejs.org/en/download) with npm.
  Use a current long-term support release such as **Node 24**. The lab also
  supports Node 20 from 20.19 and Node 22 from 22.13.
- Permission to install dependencies from approved sources. If your organization
  manages software, use its approved installation process.

<details>
<summary>Check Git, Node.js and npm before class</summary>

Open PowerShell on Windows or Terminal on macOS/Linux. Run each command separately.
If a command isn't found, install the tool and reopen the terminal before continuing.

```text
git --version
node --version
npm --version
```

On Windows, use `npm.cmd` instead of `npm` if PowerShell blocks `npm.ps1`.
Each command should print a version. If you see an error, fix it before starting
the app. See [Troubleshooting](#troubleshooting) for common problems.

</details>

### Choose one track

The two tracks provide the same application programming interface (API). Pick the
language you want to practice. Everyone uses the same web app and handouts.

| Track | Install | Check in your terminal | Working folder |
| --- | --- | --- | --- |
| **Java** | Java Development Kit (JDK) **21**, including the compiler. The Maven wrapper is included. | `java -version` and `javac -version` | [api](api) |
| **Python** | Python **3.11 or newer**, including `venv` and `pip`. No Java required. | Windows: `py -3 --version` · macOS/Linux: `python3 --version` | [api-python](api-python) |

## Which branch should I use?

A **branch** is a version of the project. The course has two branches, and both
include Java and Python. Choosing a day in Case desk does **not** switch Git branches.

| Course branch | When to use it | What you'll see |
| --- | --- | --- |
| [`main`](https://github.com/pradofernando/CMS-Copilot-Advanced-lab/tree/main) | **Day 1 (Level 2).** Fork this default branch. | **0 of 7 done**. Withdraw says **Not built yet**. You'll build the kit and the feature. |
| [`level2-complete`](https://github.com/pradofernando/CMS-Copilot-Advanced-lab/tree/level2-complete) | **Day 2 (Level 3) catch-up.** Use it if you missed or didn't finish Day 1. | **4 of 7 done**. The rules, skill and working Withdraw feature are included. You still build the agents and pipeline checks. |

**Where do I make my changes?** Create a practice branch in your clone.
These are suggested names, not branches you need to find on the course page:

- **`my-level2`**: Create it from `main` when the [Day 1 handout](labs/level2-starter-kit.md)
  asks. If you finish Day 1 with **4 of 7 done and a working Withdraw button**,
  keep using this branch on Day 2.
- **`my-level3`**: Only for catch-up. [Save your work](#save-your-work), then
  [follow the checkpoint steps](#fell-behind) to create it from `level2-complete`.
  This works even if you copied only `main` when you forked.

Run `git branch --show-current` to check which branch you're on. For the Day 2
pull request, use **your fork** for both sides: **base** = `main`, **compare** =
your practice branch.

## Fork and open the lab

A **fork** is your copy on GitHub. A **clone** is the copy you open on your computer.
For the full lab, do both. Already have a fork or clone?
[Check your existing copy](#check-an-existing-day-1-copy) before starting.

1. **Open the original course repository.** Sign in to GitHub and go to
   [https://github.com/pradofernando/CMS-Copilot-Advanced-lab/tree/main](https://github.com/pradofernando/CMS-Copilot-Advanced-lab/tree/main).
   Start on **main**. Bookmark this page.

2. **Create your fork.** Select **Fork** in the upper-right corner or
   [open the fork form](https://github.com/pradofernando/CMS-Copilot-Advanced-lab/fork).
   Choose your GitHub account as **Owner**. Keep the repository name, leave
   **Copy the main branch only** checked and select **Create fork**. If you
   already have a fork, open it instead. If you cannot fork, use the
   [local-only instructions](#clone-without-a-fork).

3. **Clone your fork to your computer.** On **your fork**, select the green
   **Code** button, choose **Local → HTTPS** and select the copy icon. The address
   should contain **your username** instead of `pradofernando`. For example:
   `https://github.com/YOUR-USERNAME/CMS-Copilot-Advanced-lab.git`.

   In PowerShell (Windows) or Terminal (macOS/Linux), go to the folder where
   you keep projects. **Before running the commands**, replace `YOUR-FORK-URL`
   with the full address you copied. Keep the folder name at the end. Run one
   line at a time:

   ```text
   git clone YOUR-FORK-URL cms-copilot-advanced-lab
   cd cms-copilot-advanced-lab
   code .
   ```

   Prefer menus? [Use Git: Clone in VS Code](#clone-with-vs-code) instead.

   Your fork is called **`origin`**. Send your work there. Use the original
   repository, **`upstream`**, only to [get the Day 2 checkpoint](#fell-behind).

4. **Check the folder in VS Code.** In Explorer you should see `api`, `api-python`,
   `db`, `feeds`, `labs`, `web` and `README.md` **together**. This is the project
   root. If `code .` didn't work, choose **File → Open Folder** and open
   **`cms-copilot-advanced-lab`**, not just one language folder. Review the
   project before trusting the workspace.

5. **Start one track.** Open a new **Chat** in VS Code. Choose **Lab Setup**
   from the agent picker and send this message **in Chat, not in the terminal**:

   ```text
   Set me up for Level 2.
   ```

   Choose **Java** or **Python** when prompted. Read each command before
   approving it. Leave both terminals running and open the local link it gives you.

[![VS Code Explorer should show the whole cms-copilot-advanced-lab folder. Choose Lab Setup in Chat, send Set me up for Level 2, and choose Java or Python. Both use the same web app.](docs/images/guide-setup.png)](docs/images/guide-setup.png)

## Start with Lab Setup

After step 5, Lab Setup checks your tools, installs the lab dependencies, runs
tests and starts two local servers. It does not commit or publish your work.

| Where to look | What success looks like |
| --- | --- |
| Terminal 1 | One API is running: Java on `8080` **or** Python on `8000`. The terminal stays busy. |
| Terminal 2 | The web server shows a local address, normally `http://127.0.0.1:5173/`. |
| Browser | [Case desk](http://127.0.0.1:5173/) shows your track. **[Check your screen](#check-your-screen)** before class. |

The browser link works only **after** you start the servers. If Lab Setup isn't
listed, use [manual setup](#manual-setup). Don't start another copy if the app
is already running. For Day 2, [check your saved work first](#fell-behind).

<details>
<summary>Check that you cloned the right repository</summary>

The three commands in step 3 do different jobs. `git clone` downloads your fork,
`cd` moves into that folder and `code .` opens it in VS Code. The dot means
“the folder I'm in.” Even if you renamed your fork, the last part of the clone
command gives your local folder the name used in the instructions.

From the root, open **Terminal → New Terminal** in VS Code and run:

```text
git status --short --branch
git remote
```

A new clone of your fork normally shows `## main...origin/main` and a remote
named `origin`. The **name alone** doesn't tell you the owner. Check the address
you copied in step 3. If in doubt, run `git remote get-url origin` privately
and check the username. Never put a token into a clone address or paste the
output into chat. If you cloned the instructor's copy by mistake, stop before
publishing. Keep any existing work and clone your fork into a separate folder.

[![The original belongs to pradofernando. After forking, copy the HTTPS address that starts with your own username. The fork is origin; the instructor repository is upstream.](docs/images/fork-and-clone.png)](docs/images/fork-and-clone.png)

</details>

## Other ways to open the lab

**Already running?** Skip to [Check your screen](#check-your-screen). Otherwise
choose **one** option below. Don't clone the same folder twice.

### Clone with VS Code

Use this alternative to the **terminal commands in step 3**. You still need
your fork for the GitHub exercises.

1. On **your fork**, select **Code → Local → HTTPS** and copy the full address.
2. In VS Code, open the Command Palette: **Ctrl+Shift+P** on Windows/Linux or
   **Cmd+Shift+P** on macOS. Type `Git: Clone` and select it.
3. Paste the address and press **Enter**. Sign in through the browser if prompted.
4. Choose a **parent** folder, for example Documents. VS Code creates the project
   folder inside it. Its name may keep the uppercase letters from GitHub.
5. Choose **Open**, check the root folders in **step 4** above and select
   **Lab Setup** in **step 5**. Don't run `git clone` again.

### Clone without a fork

If you can download the public code but cannot create a fork, you can still
edit, test and run the lab locally. This command deliberately names the
instructor's remote `upstream` and **does not create an `origin`**.

```text
git clone --origin upstream https://github.com/pradofernando/CMS-Copilot-Advanced-lab.git cms-copilot-advanced-lab
cd cms-copilot-advanced-lab
code .
```

Return to **steps 4 and 5**. You'll have Git history and can make local commits.
**Do not push to `upstream`**. Skip publishing, pull requests and ruleset changes.
Run the checks locally and follow the instructor's GitHub demo instead.

### Download a ZIP

Choose **Code → Download ZIP** on the instructor's `main` branch or
[download the Day 1 ZIP](https://github.com/pradofernando/CMS-Copilot-Advanced-lab/archive/refs/heads/main.zip).
Extract it first. In VS Code, open the folder **inside** the extracted archive
that contains this README. On macOS/Linux, if you see “Permission denied” for
the wrapper or formatter, run `chmod +x api/mvnw scripts/format.sh` from that folder.

Use **step 5** or [manual setup](#manual-setup). A ZIP has no Git history. Skip Git
commands and GitHub-only steps. Keep your work when you download the [Day 2 ZIP](#fell-behind)
by extracting it to a **different folder**.

### Check an existing Day 1 copy

Kit tracker reads the files in your project, not your GitHub account. A fresh
`main` starts at **0 of 7**. The `level2-complete` checkpoint starts at **4 of 7**
with Withdraw already built. **If you've started the exercises, keep your work.**
Don't delete files to get back to zero.

If you got the lab early and haven't started yet, stop the lab servers and
update your copy:

- **Fork:** Open your fork on GitHub, select `main`, then **Sync fork → Update
  branch** if it's behind. If you haven't cloned yet, continue at **step 3** above.
- **Existing clone:** Run `git status --short --branch` in the lab root. Only
  on a clean `main`, run `git pull --ff-only origin main` after syncing your fork.
  For a [direct clone](#clone-without-a-fork), use `git pull --ff-only upstream main`.
- **ZIP:** [Download the current Day 1 ZIP](#download-a-zip) and extract it into
  a **new folder**. Extracting over an older copy can leave completed files behind.

If you see local changes, a conflict or a request to discard commits, stop and
ask the instructor. After updating, repeat **step 5** and select **Kit tracker →
Check files**. Expect **0 of 7 done** and **Next: Repo-wide rules**.

## Check your screen

On **Case board**, **Feed inspector** and **Kit tracker**, select **Quick guide**
for a short explanation of what you're seeing. Select **×**, press **Esc** or
click outside the guide to put it away.

### 1. Confirm your track

Home briefly says **Checking your setup**, then **You're set up · Java track** or
**You're set up · Python track**.

- **New to the lab?** Select **Start walkthrough**. Follow one fictional request
  through five topics: the case, rules, skills, agents and checks. Compare **Starter**
  with **Your goal**, or try the **Checks** example to see why a typo matters.
  These previews don't change your cases, source files or Kit tracker. **Resume
  walkthrough** returns to your last topic when browser storage is enabled.
- **Following the call?** Select **Today’s lab**, then **Level 2 (Day 1)** or
  **Level 3 (Day 2)**. Open the file listed under **Open in VS Code** or use
  **Open lab step 1** to read the first exercise here. Expand **Lab hints** for
  a nudge or **Setup & restart** for the commands to send to Lab Setup.

Choose **Light**, **Dark** or **System** at the top right of any page.
**System** follows your device's color setting by default. Case desk remembers
your choice in this browser if site storage is enabled. To change it with the
keyboard, press **Tab** to reach the theme picker, then use the arrow keys.

[![Case desk Home on the Python track. Start walkthrough opens the five-topic guide. Today’s lab takes you to the day tabs, handout, times and help.](docs/images/case-desk-home.png)](docs/images/case-desk-home.png)

*The example shows Python. Java participants should see Java in the heading.
Select any image in this guide to enlarge it.*

### 2. Open a case

Choose **Case board**. You should see **30 requests in five lanes**. Search
for `PA-001` or `Mobility assessment`, open the card under **Submitted**, then
select **Withdraw**. If you followed the walkthrough link, PA-001 is already
filtered for you. Clear the search to see all 30 requests again.

[![PA-001 is in Submitted. Selecting Withdraw displays Not built yet and a reminder to restart the API if the feature is already built.](docs/images/first-case.png)](docs/images/first-case.png)

**“Not built yet” means your starter is working.** You'll add this feature in
Level 2, step 4. Don't fix it during setup. Press **Escape** to close the drawer.
You can also move between cards with **Tab** or the arrow keys and open one with **Enter**.

The circular clocks show the **Illustrative turnaround target for training**:
72 hours for expedited cases and 7 calendar days for standard cases. These are
practice values, not policy. Times vary because the cases are seeded when the API starts.

### 3. Check the kit and feed

| Open | What you should see on a fresh `main` | What to do during the lab |
| --- | --- | --- |
| **Kit tracker** | **0 of 7 done**. Six files are missing; the build-only workflow is incomplete. | Use **Next** for the first unfinished item or **Handout** beside any check. Copy the prompt, save your files, then select **Check files**. |
| **Feed inspector** | **PASS** and **3** parsed records. | Save the export and choose **Recheck feed**. If it fails, read the first error and use **Show line** to jump to the highlighted source. |

[![Starter results: Kit tracker shows 0 of 7 and the Handout link; Feed inspector shows PASS for all three records.](docs/images/starter-checks.png)](docs/images/starter-checks.png)

**Stuck on a kit check?** Save your work and select **Check files**. Expand
**Copy help request**, choose an unfinished check and review the message.
Select **Copy** and paste it privately to your instructor. Nothing is sent
automatically. The message includes only the check's day, your track, the kit
score, the check name and its status. Leave personal details, case data and
logs out of the chat.

#### Why do we use XML?

Imagine a vendor sends three requests in a file. How can we tell whether our
system can use them? We use **XML** (Extensible Markup Language) because its
tags label each piece of data, and both the Java and Python tracks can check
the file against the same rules.

- **The data:** [vendor-export.xml](feeds/vendor-export.xml) is a sample export,
  not a live copy of the Case board. Each `<authorization>` block is one request.
  **Parsed records** shows what the app could read from those blocks.
- **The rules:** [vendor-export.xsd](feeds/schema/vendor-export.xsd) is the XML
  schema. It specifies which fields must appear, in what order and which values
  are allowed. **Schema validation** checks the file against those rules.

In **Feed inspector**, expand **What does the schema check?** to see why a
build can miss a typo. **How do I read the tags?** explains one line of XML,
and **What do the fields mean?** defines the five fields on each card.
Select the same heading again to close the explanation.

**See the difference:** Select `PENDED` in **Record 02** to highlight
`<authStatus>PENDED</authStatus>` on line 14. You can also focus any underlined
value and press **Enter**. If someone typed `PENDNG`, the app could still
read the tags and display the record, but the status would be invalid. The app
can build successfully with that typo. That's why you add a separate XML check
on Day 2.

**Ready for class?** If those checks match, keep the terminals open. Switch
from Lab Setup to the normal coding agent and follow the instructor's slides.

## Test your fork before Day 2

On Day 2, GitHub runs a check named `ci` in your fork. This quick test shows whether your account can run it.

1. [Fork the lab](https://github.com/pradofernando/CMS-Copilot-Advanced-lab/fork). Already have a fork? Open it.
2. Open your fork's **Actions** tab and turn on workflows. If you see **I understand my workflows, go ahead and enable them**, select it.
3. Change one line in the README on a new branch, then open a pull request to **your own** `main`. `ci` should go green.
   - On your fork, open `README.md`, select the pencil, change one line and select **Commit changes**.
   - Choose the option to create a new branch and start a pull request, then select **Propose changes**.
   - Check that the base repository is **your fork**, not `pradofernando`. Then select **Create pull request**.

[![1. Fork the lab. Choose your account as Owner. 2. Turn on workflows. Use your fork's Actions tab. 3. Open a pull request. Send it to your own main. ci turns green. Close it without merging.](docs/images/fork-test.png)](docs/images/fork-test.png)

When `ci` finishes, close the pull request without merging it.

**If CMS blocks builds**, you can still use the local checks in the [Day 2 handout](labs/level3-agents-and-pipeline.md) to see the feed fail and then pass.

## Follow the two days

| Day | Open this handout | Hands-on time (ET) | Finish line |
| --- | --- | --- | --- |
| 1 · Intermediate | [Level 2: Team starter kit](labs/level2-starter-kit.md) | 10:45–11:25 AM | **4/7** and a working Withdraw button |
| 2 · Advanced | [Level 3: Agents and pipeline](labs/level3-agents-and-pipeline.md) | 9:40–10:10 AM and 10:40–11:20 AM | **6/7** after the agents, **7/7** after adding the workflow checks |

Each step has a **Prompt**, **Done when** and **Stuck?** section. The [course map](COURSE-MAP.md)
has the full schedule. The tracker checks file structure, not whether Copilot used
a rule or a test passed. Check the actual edits and test output too.

[![Day 1: reach four kit items and test Withdraw. Day 2: add the two agents for six items, then the workflow for seven. Verify behavior as well as the counts.](docs/images/guide-checkpoints.png)](docs/images/guide-checkpoints.png)

<details>
<summary>Day 1: Which files count for my track?</summary>

In your clone, start a practice branch with `git switch -c my-level2` when the
handout asks. If you already created it, use `git switch my-level2` from a clean
working tree. Skip Git commands if you're working from a ZIP.

| What you'll create | Path | `applyTo` when needed |
| --- | --- | --- |
| Team rules | `.github/copilot-instructions.md` | Repository-wide |
| **Java only** | `.github/instructions/java.instructions.md` | `'api/**/*.java'` |
| **Python only** | `.github/instructions/python.instructions.md` | `'api-python/**/*.py'` |
| Web rules, both tracks | `.github/instructions/typescript.instructions.md` | `'web/src/**/*.ts,web/src/**/*.tsx'` |
| Endpoint skill | `.github/skills/add-endpoint/SKILL.md` | Use the skill name and description |

Create **one** language rule, not both. Separate patterns with commas, not braces.
Each rules file must match at least one real file. Save files as UTF-8.

The existing code deliberately contains different logging, route and error
styles. Apply your rules to **new work**. Leave older examples and existing
migrations in place. After implementing [PA-07](backlog/PA-07-withdraw-request.md),
restart the API and try **Withdraw** on PA-001 again. Look for one new history
event and a **Withdrawn** lane. The kit stays at **4/7**.

</details>

<details>
<summary>Day 2: How do I hand off a review and run checks in my fork?</summary>

Use the [review checklist](docs/review-checklist.md). In Kit tracker, the **Test Writer**
handout has a second **Copy** button for the `handoffs` block. It keeps the indentation.
If allowed by your team, enable the experimental VS Code **User** setting
`chat.agentHost.handoffs.enabled` and start a new chat. No button? Select **Test Writer**
and pass along the finding with `Write tests for each finding above.`

[![CMS Reviewer describes the issue. You choose whether to hand off. Test Writer checks existing tests and adds a focused test.](docs/images/guide-handoff.png)](docs/images/guide-handoff.png)

For the pipeline, enable workflows in **your fork's Actions tab** if allowed.
Use a practice branch. [Save a checkpoint](#save-your-work) first. When the handout
asks you to publish a commit, confirm `origin` is your fork and run:

```text
git push -u origin HEAD
```

On your fork, select **Pull requests → New pull request**. GitHub may suggest
the original repository as the destination. **Change the base repository to
your fork**, set **base** to `main`, and set **compare** to your practice
branch. Use **compare across forks** if the owner selectors aren't visible.
Check the changes, then choose **Create pull request**. Wait for `ci` to pass
once before trying to require it. No merge is needed for the exercise.

[![For your practice pull request, compare a work branch against main. Both owners must be your account, not the instructor.](docs/images/guide-pull-request.png)](docs/images/guide-pull-request.png)

During the feed exercise, keep the typo **local** until `ci` is required.
Restore the valid feed before finishing. A green tracker doesn't enforce a
merge rule. If you can't run Actions or edit rules, follow the screen share and
run the checks locally. GitHub Enterprise Server requires an approved self-hosted
runner and GitHub Connect or synced copies of the pinned actions.

[![Example of the Day 2 check: line 14 has an invalid XML status, Record 02 remains readable and the inspector returns to PASS after the correction.](docs/images/guide-feed-check.png)](docs/images/guide-feed-check.png)

</details>

## Save your work

**Save** writes your files to disk. **Commit** records a checkpoint on your
computer. **Push** publishes those commits to GitHub. You do not need to push
to move from Day 1 to Day 2 on the same computer.

1. In VS Code, choose **File → Save All**. Look at the branch name in the
   bottom-left corner. Work on a practice branch, not `main`. The Day 1
   handout suggests `my-level2`.
2. Open **Source Control** and select each changed file to inspect it.
   Stage only your lab changes using the **+** beside each file. Leave out
   credentials, private notes, environment folders and generated files.
3. Enter a short message such as `Save my Level 2 starter kit`. Select
   **Commit**, not **Commit & Push** or **Sync Changes**.
4. In the root terminal, run `git status`. Look for **working tree clean**.
   If changes remain, review them before switching branches. Don't discard
   them to make the message disappear.

If you're working from a ZIP, **Save All** and keep that folder. Use a separate
folder for the Day 2 download.

## Manual setup

Use this **instead of** Lab Setup. In VS Code, select **Terminal → New Terminal**.
Start each terminal in the [repository root](#fork-and-open-the-lab). Run one line
at a time. Stop and read the first error if a command fails. In VS Code, the **+**
in the Terminal panel opens another terminal. Don't stop Terminal 1 to type the
web commands.

[![Terminal 1 runs either Java on 8080 or Python on 8000. Terminal 2 runs the website in web. Keep both open and browse to 127.0.0.1:5173.](docs/images/two-terminals.png)](docs/images/two-terminals.png)

### Terminal 1: Start one API

Expand **only your track**. Choose the commands for your operating system.
The last command keeps running; that's expected.

<details>
<summary><strong>Java</strong> · Spring Boot on port 8080</summary>

**Windows PowerShell**

```powershell
cd api
.\mvnw.cmd -B test
.\mvnw.cmd spring-boot:run
```

**macOS / Linux**

```sh
cd api
./mvnw -B test
./mvnw spring-boot:run
```

On the starter, look for **14 tests**, no failures and **BUILD SUCCESS** before
starting the server. A test deliberately triggers a legacy 500 response. Judge
the run by the final summary, not the single error log.

Open [the Java API check](http://127.0.0.1:8080/api/lab/info). Expect `{"track":"java"}`.
Leave this terminal running and open Terminal 2.

**VS Code alternative:** With the recommended Java extensions installed,
choose **Run and Debug → Prior Authorization Tracker → Run** instead of the
`spring-boot:run` command. The [launch configuration](.vscode/launch.json)
starts Java in `api` so it can find the shared data.

</details>

<details>
<summary><strong>Python</strong> · FastAPI on port 8000</summary>

The first command creates an isolated environment named `.venv` in the root.
The later commands use it directly, so you don't need to activate it.

**Windows PowerShell** · If `py -3` isn't installed, use `python` after checking
that it's version 3.11 or newer.

```powershell
py -3 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r api-python\requirements.txt
cd api-python
..\.venv\Scripts\python.exe -m pytest -q
..\.venv\Scripts\python.exe -m uvicorn main:app --host 127.0.0.1 --port 8000
```

**macOS / Linux**

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r api-python/requirements.txt
cd api-python
../.venv/bin/python -m pytest -q
../.venv/bin/python -m uvicorn main:app --host 127.0.0.1 --port 8000
```

On the starter, look for **17 passed**. Open [the Python API check](http://127.0.0.1:8000/api/lab/info).
Expect `{"track":"python"}`. Leave this terminal running and open Terminal 2.

For the feed exercise, always run the **full** `python -m pytest -q` suite
using this environment from `api-python`. The tests in `tests/test_feed.py`
use copies and can pass even when the actual export is broken.

</details>

### Terminal 2: Start the website

Open a **new terminal** at the root. Both tracks install and check the same
web app. Use `npm.cmd` in place of `npm` if PowerShell blocks the command.

```text
cd web
npm ci
npm test
npm run lint
npm run build
```

Expect **27 web tests** to pass on the starter. The build checks and bundles the
code; it doesn't start the site. In that same `web` terminal, run **one** command
from the table. `LAB_API_PORT` tells the website which API to contact.

| Your track | Windows PowerShell | macOS / Linux |
| --- | --- | --- |
| Java | `$env:LAB_API_PORT='8080'; npm.cmd run dev` | `LAB_API_PORT=8080 npm run dev` |
| Python | `$env:LAB_API_PORT='8000'; npm.cmd run dev` | `LAB_API_PORT=8000 npm run dev` |

Open **[http://127.0.0.1:5173/](http://127.0.0.1:5173/)** and [check your screen](#check-your-screen).
If you see a short line of JSON instead, you're looking at the API port, not the website.

## Stop and restart

- **Stop:** Press **Ctrl+C** in each running terminal. If you used Run and Debug,
  stop the Java session there. The 30 in-memory cases reset on restart. Your
  saved files and Git commits stay on disk.
- **Restart:** Ask Lab Setup `Restart my app.` Or repeat the last server command
  in `api` or `api-python`, then the matching `npm run dev` command in `web`.
  Reuse the Python environment. You don't need a fresh clone or install every time.
- **After edits:** Restart the API after changing API code or migrations. For
  saved kit or feed files, choose **Check files** or **Recheck feed** instead.

## Fell behind

**Save your work first.** At 9:00 ask Lab Setup `Set me up for Level 2.` or
`Set me up for Level 3.` If you already have **4/7** and working withdrawal,
keep your own branch for Day 2. On Home, choose **Level 3 (Day 2)** and open
the [agents and pipeline handout](labs/level3-agents-and-pipeline.md).

<details>
<summary>Day 2: Start from the completed Level 2 branch without replacing my work</summary>

1. Stop both servers. [Save changes and commit your work](#save-your-work) on your own branch.
   Run `git status`. Continue **only if the working tree is clean**.
2. Run `git remote`. For a fork, `origin` should be yours. A
   [direct clone](#clone-without-a-fork) already has `upstream`; skip to step 3.
   If you copied only `main`, you can get the instructor's other branch by
   adding a second remote. Run this **only if** `upstream` isn't already set:

   ```text
   git remote add upstream https://github.com/pradofernando/cms-copilot-advanced-lab.git
   ```

3. If `upstream` already exists, verify that it points to the course repository.
   Stop if it points elsewhere. Then run:

   ```text
   git fetch upstream
   git switch --no-track -c my-level3 upstream/level2-complete
   ```

   This creates a **new local branch**, not a change to your Day 1 branch.
   `--no-track` keeps it from tracking the instructor's branch. If you already
   created `my-level3`, use `git switch my-level3` instead of creating it again.
4. Restart both servers and select **Level 3 (Day 2)** on Home. Confirm the
   kit shows **4 of 7**. Try Withdraw on PA-001 and check the status history.
   If you run tests, the checkpoint has **20 Java** or **23 Python** tests,
   plus **27 web** tests. Your own solution may have a different count.

</details>

**Using a ZIP?** [Download the Day 2 catch-up ZIP](https://github.com/pradofernando/CMS-Copilot-Advanced-lab/archive/refs/heads/level2-complete.zip).
Extract it to a **different folder**, open that root in VS Code and repeat setup.

## Troubleshooting

| What you see | What to try first |
| --- | --- |
| **I already have a fork, or I see 4 of 7 before starting** | [Check your existing Day 1 copy](#check-an-existing-day-1-copy). Make sure you opened `main`, not the Day 2 checkpoint. |
| **Repository not found** | Check that you replaced `YOUR-FORK-URL`, not the folder name. Copy the address from **Code**, not the browser address ending in `/tree/main`. |
| **Destination path already exists** | Don't delete that folder. Open it if it contains this lab, or choose a different parent folder before cloning again. |
| **`code` isn't recognized** | In VS Code select **File → Open Folder** and choose the folder containing both API folders, `labs` and `web`. The clone may already have succeeded. |
| **Lab Setup isn't in Chat** | Open the root, check sign-in and confirm the [agent file](.github/agents/lab-setup.agent.md) is there. Start a new chat. If policy limits agents, use [manual setup](#manual-setup). |
| **Start your API** or the wrong track | Check the link for [Java](http://127.0.0.1:8080/api/lab/info) or [Python](http://127.0.0.1:8000/api/lab/info). If it answers, restart Terminal 2 with the matching port, then select **retry**. |
| **`npm` can't find `package.json`** | Run the web commands in `web`, not the repository root. |
| **Java can't find the compiler** | Check `javac -version`. Install a JDK, not just a runtime, and reopen VS Code. |
| **Python reports a missing module** | Use the root `.venv` interpreter for both installation and startup. Check which folder your terminal is in. |
| **A kit item stays incomplete** | Save as UTF-8 and check the filename. For `applyTo`, use comma-separated patterns, not `{ts,tsx}`. Select **Check files**. |
| **Withdraw still says “Not built yet” after step 4** | Check the active branch and track. Restart the API you changed, then retry an open case. |
| **No `ci` check on the pull request** | Verify the base is **your fork's `main`**, not the course repository. Check the fork's **Actions** tab and your organization's policy. |

<details>
<summary>A port is already in use</summary>

Don't stop someone else's process. Stop your own duplicate server or use a free
port. For example, to use **18080** for the API, replace the start command in
Terminal 1 with the appropriate command below.

| Track | Windows PowerShell | macOS / Linux |
| --- | --- | --- |
| Java, from `api` | `.\mvnw.cmd spring-boot:run "-Dspring-boot.run.arguments=--server.port=18080"` | `./mvnw spring-boot:run "-Dspring-boot.run.arguments=--server.port=18080"` |
| Python, from `api-python` | `..\.venv\Scripts\python.exe -m uvicorn main:app --host 127.0.0.1 --port 18080` | `../.venv/bin/python -m uvicorn main:app --host 127.0.0.1 --port 18080` |

In Terminal 2, use `$env:LAB_API_PORT='18080'; npm.cmd run dev` on Windows or
`LAB_API_PORT=18080 npm run dev` on macOS/Linux. If only the website port is busy,
keep your API setting and append `-- --port 5174` to the web start command.
Open [http://127.0.0.1:5174/](http://127.0.0.1:5174/) instead.

</details>

**Still stuck?** Tell the instructor your day, step, track, operating system,
working folder and the first error message. Remove personal paths and secrets.
For example: “Level 2, step 2, Python on Windows. The TypeScript file is saved,
but Check files still says Incomplete.”

## Project reference

| Resource | What it's for |
| --- | --- |
| [Java commands](api/AGENTS.md) · [Python commands](api-python/AGENTS.md) | Folder maps, tests and startup. For Java style checks, use `.\mvnw.cmd -B checkstyle:check` or `./mvnw -B checkstyle:check` in `api`. |
| [Web app](web/src) · [Walkthrough](web/src/lab/lessons.ts) · [Lab hints](web/src/lab/hints.ts) | Case desk, guided examples, setup messages and track-specific hints. |
| [Shared migrations](db/migrations) | Both tracks load the same synthetic cases into H2 (Java) or SQLite (Python). |
| [Vendor export](feeds/vendor-export.xml) · [XML schema](feeds/schema/vendor-export.xsd) | The three-record feed and its validation rules. You don't need `xmllint` to run the API tests locally. |
| [PA-07: Withdraw](backlog/PA-07-withdraw-request.md) · [PA-12: Decision reasons](backlog/PA-12-decision-reasons.md) | The Day 1 feature and the Day 2 planning exercise. |
| [Build workflow](.github/workflows/ci.yml) | Starts as build-only. You'll add checks on your fork during Day 2. |

<details>
<summary>Local API routes and optional formatter demo</summary>

- `GET /api/lab/info` reports the running track.
- `GET /api/prior-auths`, `GET /api/prior-auths/{id}` and `GET /api/prior-auths/{id}/history`
  serve the board and drawer. Use `1` for PA-001.
- `GET /api/feed/summary` returns the export, parsed records and schema result.
- `GET /api/lab/kit` reads seven fixed paths. Pattern matching skips `.git`,
  `node_modules`, `.venv`, `target` and `dist`.

For the optional formatter demo, save your work first. After running `npm ci`
in `web`, run `.\scripts\format.ps1` or `./scripts/format.sh` from the root.
These scripts rewrite Java and web source, plus Python when the root environment
is available. Review the changes. No hooks are installed.

</details>
