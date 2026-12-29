import { useRead } from "./api";
import { GuideImage, Handout } from "./lab/Handout";
import type { Level } from "./lab/hints";
import { GuideItem, Icon, LoadStatus, PageTitle } from "./ui";

type Item = { path: string; present: boolean; valid: boolean };
type Step = { path: string; title: string; done: string; level: Level; time: string };

function stepsFor(python: boolean): Step[] {
  return [
    {
      path: ".github/copilot-instructions.md",
      title: "Repo-wide rules",
      done: "Write the team’s rules for new code.",
      level: 2,
      time: "10:48",
    },
    {
      path: `.github/instructions/${python ? "python" : "java"}.instructions.md`,
      title: python ? "Python rules" : "Java rules",
      done: "Use an applyTo pattern that matches a real file in your track.",
      level: 2,
      time: "10:58",
    },
    {
      path: ".github/instructions/typescript.instructions.md",
      title: "TypeScript rules",
      done: "Separate applyTo patterns with commas, not braces like {ts,tsx}. At least one must match a real file.",
      level: 2,
      time: "10:58",
    },
    {
      path: ".github/skills/add-endpoint/SKILL.md",
      title: "Add-endpoint skill",
      done: "Use the name add-endpoint and a description.",
      level: 2,
      time: "11:08",
    },
    {
      path: ".github/agents/cms-reviewer.agent.md",
      title: "CMS Reviewer",
      done: "Use read and search, optionally request_agent_handoff. Use a list or comma-separated string.",
      level: 3,
      time: "9:45",
    },
    {
      path: ".github/agents/test-writer.agent.md",
      title: "Test Writer",
      done: "Write the test writer’s instructions.",
      level: 3,
      time: "9:52",
    },
    {
      path: ".github/workflows/ci.yml",
      title: "Pipeline checks",
      done: "Run tests, lint (npm run lint, checkstyle:check or ruff check) and xmllint --schema.",
      level: 3,
      time: "10:40",
    },
  ];
}

export function Kit({ section }: { section: string | undefined }) {
  const result = useRead<Item[]>("/api/lab/kit");
  const items = result.data;
  const python = items?.some((item) => item.path === ".github/instructions/python.instructions.md") ?? false;
  const steps = stepsFor(python);
  const selected = steps.find((step) => `${step.level}-${step.time}` === section);
  if (selected) return <Handout step={selected} track={items ? (python ? "Python" : "Java") : undefined} />;
  const count = items?.filter((item) => item.valid).length ?? 0;
  const next = steps.find((step) => !items?.some((item) => item.path === step.path && item.valid));
  return (
    <>
      <PageTitle title="Kit tracker" action="Check files" refresh={result.refresh}>
        <GuideItem icon="kit" title="Seven files in your project">
          A fresh <code>main</code> starts at <strong>0 of 7</strong>. Add rules and a skill on Day 1 (
          <strong>4 of 7</strong>), then two agents and pipeline checks on Day 2 (<strong>7 of 7</strong>).
        </GuideItem>
        <GuideItem icon="file" title="Read the labels">
          <strong>Missing:</strong> no file at that path. <strong>Incomplete:</strong> the file needs changes.{" "}
          <strong>Done:</strong> the file passed a basic check.
        </GuideItem>
        <GuideItem icon="book" title="Find the exercise">
          <strong>Next</strong> opens the first unfinished step. <strong>Handout</strong> opens the
          instructions for any row.
        </GuideItem>
        <p>
          <strong>After each edit:</strong> Save in VS Code, then select <strong>Check files</strong>. Run
          your tests separately.
        </p>
      </PageTitle>
      {!items ? (
        <LoadStatus {...result} />
      ) : (
        <>
          <div className="kit-progress sheet">
            <strong role="status">
              {count} of {steps.length} done
            </strong>
            <progress value={count} max={steps.length} aria-label="Kit progress" />
            {next ? (
              <a className="text-button" href={`#kit/${next.level}-${next.time}`}>
                Next: {next.title}
                <Icon name="arrow" size={17} />
              </a>
            ) : (
              <span className="kit-ready">
                <Icon name="check" size={18} />
                Kit complete
              </span>
            )}
          </div>
          {([2, 3] as const).map((level) => (
            <section key={level} className="kit-section">
              <h2>
                Level {level} · {level === 2 ? "Team starter kit" : "Agents and pipeline"}
              </h2>
              <ul className="sheet">
                {steps
                  .filter((step) => step.level === level)
                  .map((step) => {
                    const item = items.find((item) => item.path === step.path);
                    return (
                      <li key={step.path} className={item?.valid ? "complete" : ""}>
                        <div className="box">{item?.valid && <Icon name="check" size={17} />}</div>
                        <div>
                          <h3>
                            {step.title}
                            <span>{item?.valid ? "Done" : item?.present ? "Incomplete" : "Missing"}</span>
                          </h3>
                          <code>{step.path}</code>
                          <p>{step.done}</p>
                        </div>
                        <a
                          href={`#kit/${level}-${step.time}`}
                          aria-label={`${step.title} handout at ${step.time}`}
                        >
                          Handout <Icon name="arrow" size={16} />
                        </a>
                      </li>
                    );
                  })}
              </ul>
            </section>
          ))}
          <details className="fork-help sheet">
            <summary>
              <Icon name="route" />
              What counts toward my kit?
              <Icon name="down" size={18} />
            </summary>
            <div>
              <GuideImage
                name="guide-checkpoints"
                alt="Day 1: team rules, two language rules and a skill make four checks. Day 2: two agents and the workflow bring the total to seven."
              />
              <p>
                Check files after each save. A completed item means its file passed a basic check. Try
                Withdraw and run your tests separately. The tracker doesn’t run code or check your GitHub
                settings.
              </p>
            </div>
          </details>
        </>
      )}
    </>
  );
}
