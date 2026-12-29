import type { Level } from "./hints";

type Example = {
  label: string;
  sample: string;
  outcome: string;
  explanation: string;
};

export type Lesson = {
  name: string;
  icon: "file" | "book" | "prompt" | "people" | "branch";
  title: string;
  intro: string;
  example: string;
  options: [Example, ...Example[]];
  question: string;
  steps: [string, string][];
  action: { label: string; href: string };
};

export const lessons: Lesson[] = [
  {
    name: "The case",
    icon: "file",
    title: "What should the Withdraw button do?",
    intro:
      "Imagine a clinic asks for approval before a mobility assessment. That’s a prior authorization request. Now the visit is canceled. Can the coordinator stop the review without losing the history?",
    example: "PA-001 · Mobility assessment",
    options: [
      {
        label: "Starter",
        sample: "Submitted → Withdraw",
        outcome: "Not built yet",
        explanation:
          "The button is already on the screen. The server doesn’t know how to handle it yet, so the request stays in Submitted. That’s your starting point.",
      },
      {
        label: "Your goal",
        sample: "Submitted → Withdrawn",
        outcome: "One new history entry",
        explanation:
          "The card moves out of the active queue. You can still see when it was submitted and when it was withdrawn. Nobody approved or denied it.",
      },
    ],
    question: "Why use this case to learn Copilot?",
    steps: [
      [
        "You can see the problem",
        "Open PA-001 on the Case board. The button is there, but the action behind it is missing. Look for the gap between what the screen offers and what the server can do.",
      ],
      [
        "You can spot a shortcut",
        "Hiding a card would make it disappear, but the server would still think the case was open. The next person to load the board would see it again. That’s why the change belongs on the server.",
      ],
      [
        "You can prove the change",
        "Use a short request in a fresh chat. Did Copilot use your team’s rules without being reminded? Check the code and tests, then reopen the case. A convincing answer in chat isn’t proof.",
      ],
      [
        "You can try again",
        "Restarting the server restores all 30 practice cases. Your saved code stays on disk. Each clock shows time used against a training target: 72 hours for expedited cases or 7 calendar days for standard cases. These are examples, not policy.",
      ],
    ],
    action: { label: "Find PA-001 on the board", href: "#board/PA-001" },
  },
  {
    name: "Rules",
    icon: "book",
    title: "How does Copilot know your team’s rules?",
    intro:
      "A prompt is what you ask for in one chat. An instruction is guidance you save with the project so the team can reuse it. That matters here: three older parts of the app log information in three different ways.",
    example: "Compare two instructions",
    options: [
      {
        label: "Vague",
        sample: "“Log the request the usual way.”",
        outcome: "Which way is usual?",
        explanation:
          "One old lookup prints a name. Another logs only a count. Both are existing examples, but copying the first pattern into new code could expose member data.",
      },
      {
        label: "Specific",
        sample: "“Log the action, never the member’s name or ID.”",
        outcome: "A rule you can check",
        explanation:
          "“Loaded 30 requests” describes what happened without identifying anyone. Read the generated log line to check whether Copilot actually followed the rule.",
      },
    ],
    question: "Which file should hold each rule?",
    steps: [
      [
        "One rule for everyone",
        "Put shared decisions in .github/copilot-instructions.md. Keep them short. Apply them to new work, not to the deliberately inconsistent examples you’ll review tomorrow.",
      ],
      [
        "Rules for one language",
        "Inside .github/instructions, write the file for your chosen API and a TypeScript file for the web. The applyTo line tells Copilot which paths each rule describes. Check the patterns against real files.",
      ],
      [
        "Check the evidence",
        "Open a matching file in a new chat. Look at References when available, then inspect the result. A loaded rule can still be ignored. If two rules conflict, narrow one or remove the duplicate.",
      ],
      [
        "Keep the map separate",
        "The AGENTS.md in your API folder tells you where files live and how to run tests. Leave it as a command card. Put the team’s coding decisions in the instruction files.",
      ],
    ],
    action: { label: "Open the rules exercise", href: "#kit/2-10:48" },
  },
  {
    name: "Skills",
    icon: "prompt",
    title: "Can a short request produce a complete change?",
    intro:
      "A skill is a reusable recipe for a task. You’ll write one for adding an endpoint, the address a button calls on the server. Then you’ll ask Copilot to build the Withdraw feature in a fresh chat without naming the recipe.",
    example: "What should Withdraw return?",
    options: [
      {
        label: "Open case",
        sample: "PA-001 · Submitted",
        outcome: "200 · Withdrawn",
        explanation:
          "Submitted, In review and Pended are open states. Save the new status and one history entry together. If either part fails, neither change should stick.",
      },
      {
        label: "Decided",
        sample: "PA-004 · Approved",
        outcome: "409 · Conflict",
        explanation:
          "The request exists, but it’s too late to withdraw it. Keep the decision and history intact. The same applies to a denial or a second withdrawal.",
      },
      {
        label: "Missing",
        sample: "PA-999 · No matching case",
        outcome: "404 · Not found",
        explanation:
          "There is no request 999. Return a clear missing-case response, not an empty success or a server failure. Nothing should be added to history.",
      },
    ],
    question: "How do I know the skill helped?",
    steps: [
      [
        "Write a recipe, not the answer",
        "In .github/skills/add-endpoint/SKILL.md, describe when to use the skill and how to read a story, check inputs, make a change and test it. Link one small template.",
      ],
      [
        "Check discovery",
        "Type / in a new chat. Seeing add-endpoint means it can be found. Cancel without selecting it. A listing does not tell you whether the next request will use it.",
      ],
      [
        "Try a fresh chat",
        "Use the short prompt in step 4 of your handout. PA-07 is the work item; PA-001 is the example case. Keep the web app and older routes intact. See what the kit supplied without extra reminders.",
      ],
      [
        "Prove the result",
        "Read the changes and test output. Restart the API. Withdraw PA-001, close the drawer and look for it in the new lane. Kit tracker still says 4 of 7: it checks files, not the behavior of the button.",
      ],
    ],
    action: { label: "Open the skill exercise", href: "#kit/2-11:08" },
  },
  {
    name: "Agents",
    icon: "people",
    title: "Who reviews the change? Who tests it?",
    intro:
      "An agent is a role with instructions and a set of tools. Give one agent permission to read and report, and another permission to write tests. You decide when to pass a finding from one to the other. That’s a handoff.",
    example: "One issue, two roles",
    options: [
      {
        label: "CMS Reviewer",
        sample: "GET /priorAuth/999 → 200, empty body",
        outcome: "Explain the risk",
        explanation:
          "The older route reports success for a case that doesn’t exist. Ask for the file, line, impact and suggested fix. The reviewer can read and search, but it shouldn’t edit or run commands.",
      },
      {
        label: "Test Writer",
        sample: "GET /api/prior-auths/999 → 404",
        outcome: "Turn the finding into a check",
        explanation:
          "Compare the older lookup to the preferred route. Check existing tests first. A test can document the difference without changing either endpoint or rewriting the app.",
      },
    ],
    question: "What stays under my control?",
    steps: [
      [
        "Pick a small scope",
        "Start with the older lookups in LegacyController.java on Java or main.py on Python. Use docs/review-checklist.md. Ask for evidence rather than a list of opinions.",
      ],
      [
        "Make the handoff",
        "Choose Test Writer after reviewing the findings. If there’s no handoff button, select Test Writer yourself, include the finding and send: “Write tests for each finding above.”",
      ],
      [
        "Approve a specific command",
        "Read what it will run, where it will run and what it can change. Check the test summary and the changed files yourself. A role description alone doesn’t prevent unrelated edits.",
      ],
      [
        "Take it to a bigger task",
        "For PA-12, planning decision reasons, use separate chats to plan, choose one small part, build and test it, then review. You don’t have to build that whole story in this workshop.",
      ],
    ],
    action: { label: "Open the reviewer exercise", href: "#kit/3-9:45" },
  },
  {
    name: "Checks",
    icon: "branch",
    title: "Can a check catch what a person missed?",
    intro:
      "A pipeline is a list of commands GitHub runs for a change. The starter only builds the app. You’ll add tests, code checks and a check for the vendor file. Then you’ll see what happens when one value is misspelled.",
    example: "Preview line 14 of the feed",
    options: [
      {
        label: "Valid value",
        sample: "<authStatus>PENDED</authStatus>",
        outcome: "PASS · Allowed status",
        explanation:
          "The XML file lists three requests. Its schema is a rulebook for the fields, their order and the values they can hold. PENDED is on the list.",
      },
      {
        label: "One typo",
        sample: "<authStatus>PENDNG</authStatus>",
        outcome: "FAIL · Line 14",
        explanation:
          "The tags still match, so the file is readable. But PENDNG isn’t an allowed status. A schema check catches that mistake even when the app builds successfully.",
      },
    ],
    question: "How does a failed check stop a merge?",
    steps: [
      [
        "Start with a passing run",
        "On your fork, extend the job named ci. Run the XML check first so bad data fails fast. Add tests and lint, which checks code for common mistakes. Open a pull request to your own main branch.",
      ],
      [
        "Break it locally first",
        "When the instructor asks, change only line 14 in feeds/vendor-export.xml. Save it, recheck the feed, and run your API tests. Keep the typo local until ci is required on your fork.",
      ],
      [
        "Require the check",
        "A workflow reports results. A branch rule can make a passing result mandatory. With permission, publish the typo on your practice branch, see the blocked merge, then restore PENDED and run the checks again.",
      ],
      [
        "Know what you proved",
        "If Actions is unavailable, follow the demo and show the local fail and pass. A green result is evidence, not permission to merge. Take one useful rule, one review role and one automated check back to your team.",
      ],
    ],
    action: { label: "Open the pipeline exercise", href: "#kit/3-10:40" },
  },
];

export const sessionGoals: Record<Level, { title: string; description: string; firstStep: string }> = {
  2: {
    title: "Build a team starter kit",
    description:
      "Save rules your team can reuse in a new chat. Your goal is 4 of 7 kit checks and a working Withdraw button.",
    firstStep: "#kit/2-10:48",
  },
  3: {
    title: "Review and test a change",
    description:
      "Build a reviewer and a test writer. Add automated checks to reach 7 of 7, then see a bad change get blocked.",
    firstStep: "#kit/3-9:45",
  },
};
