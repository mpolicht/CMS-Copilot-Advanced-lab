import { useState, type KeyboardEvent } from "react";
import { useRead } from "./api";
import { Cover } from "./Cover";
import { GuideImage } from "./lab/Handout";
import { days, hintDetail, setupMessages, trackLabel, type Level } from "./lab/hints";
import { Walkthrough } from "./lab/Walkthrough";
import { lessons, sessionGoals } from "./lab/lessons";
import { CopyLine, Icon, preference } from "./ui";

const course = "https://github.com/pradofernando/CMS-Copilot-Advanced-lab";

function Hint({
  id,
  heading,
  nudge,
  detail,
}: {
  id: string;
  heading: string;
  nudge: string;
  detail: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <li>
      <h3>{heading}</h3>
      <p>
        <strong>Try this:</strong> {nudge}
      </p>
      <button className="text-button" aria-controls={id} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Show less" : "Show more"}
        <Icon name="down" size={15} />
      </button>
      <p className="detail" id={id} hidden={!open}>
        {detail}
      </p>
    </li>
  );
}

function DayPanel({
  level,
  selected,
  track,
  offline,
}: {
  level: Level;
  selected: boolean;
  track: string | undefined;
  offline: boolean;
}) {
  const day = days[level];
  const goal = sessionGoals[level];
  return (
    <div
      className="day"
      role="tabpanel"
      id={`panel-${level}`}
      aria-labelledby={`tab-${level}`}
      tabIndex={0}
      hidden={!selected}
    >
      <div className="session-goal">
        <h3>{goal.title}</h3>
        <p>{goal.description}</p>
      </div>
      <div className="brief">
        <div>
          <Icon name="book" />
          <div>
            <h3>Open in VS Code</h3>
            <code>{day.path}</code>
          </div>
        </div>
        <div>
          <Icon name="clock" />
          <div>
            <h3>Today’s hands-on times (ET)</h3>
            {day.sessions.map((session) => (
              <p key={session}>{session}</p>
            ))}
          </div>
        </div>
      </div>
      <a className="open-step outline" href={goal.firstStep}>
        Open lab step 1 <Icon name="arrow" size={17} />
      </a>
      <details className="hints disclosure">
        <summary>
          <Icon name="bulb" /> Lab hints <span>{day.hints.length}</span>
          <Icon name="down" size={18} />
        </summary>
        <ol>
          {day.hints.map((hint, index) => (
            <Hint
              key={hint.heading}
              id={`hint-${level}-${index}`}
              {...hint}
              detail={hintDetail(hint.detail, track)}
            />
          ))}
        </ol>
      </details>
      <details className="restart disclosure" open={offline}>
        <summary>
          <Icon name="refresh" />
          Setup &amp; restart <Icon name="down" size={18} />
        </summary>
        <div className="prompts">
          {setupMessages(level).map((message) => (
            <CopyLine key={message.intro} {...message} />
          ))}
        </div>
        <p className="setup-help">
          On a new computer?{" "}
          <a href={`${course}/tree/main#fork-and-open-the-lab`} target="_blank" rel="noreferrer">
            See the illustrated setup guide on GitHub
          </a>
          .
        </p>
      </details>
      <div className="prompt-block">
        <h3>
          <Icon name="prompt" />
          Shared prompt
        </h3>
        <CopyLine prompt={day.prompt} />
      </div>
    </div>
  );
}

export function Home() {
  const { data, error, refresh } = useRead<{ track: string }>("/api/lab/info", 8000);
  const [level, setLevel] = useState<Level>(() => (preference("lab-day") === "3" ? 3 : 2));
  const [lesson, setLesson] = useState(() => {
    const saved = preference("lab-lesson");
    return Math.max(
      0,
      lessons.findIndex((item) => item.name === saved),
    );
  });
  const levels = [2, 3] as const;

  function jumpTo(id: string, focus = true) {
    const target = document.getElementById(id);
    if (focus) target?.focus({ preventScroll: true });
    target?.scrollIntoView({
      block: "start",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  function chooseLesson(index: number, focusTitle = true) {
    const current = lessons[index];
    if (!current) throw new Error("Unknown lesson");
    setLesson(index);
    preference("lab-lesson", current.name);
    jumpTo("guide-title", focusTitle);
  }

  function select(next: Level) {
    setLevel(next);
    preference("lab-day", String(next));
    document.getElementById(`tab-${next}`)?.focus();
  }
  function keyDown(event: KeyboardEvent) {
    const { key } = event;
    if (key === "Home" || key === "End") select(key === "Home" ? 2 : 3);
    else if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(key)) select(level === 2 ? 3 : 2);
    else return;
    event.preventDefault();
  }

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <div className="eyebrow">
            <span className="ticks" />
            CMS developer training
          </div>
          <h1>
            GitHub Copilot
            <br />
            <span>Advanced Lab</span>
          </h1>
          <p className="purpose">
            Build the missing Withdraw feature in a practice app. Teach Copilot your team’s rules, then use
            reviews and tests to check the code it writes.
          </p>
          <div className="metadata">
            <span>
              <Icon name="calendar" size={18} />2 days
            </span>
            <span>
              <Icon name="clock" size={18} />
              9:00 AM-12:00 PM ET
            </span>
            <span>
              <Icon name="monitor" size={18} />
              Virtual
            </span>
          </div>
          <div className="hero-actions">
            <button className="primary" onClick={() => jumpTo("guide-title")}>
              <Icon name="route" size={19} />
              {lesson === 0 ? "Start walkthrough" : "Resume walkthrough"}
            </button>
            <button className="outline" onClick={() => jumpTo(`tab-${level}`)}>
              Today’s lab
              <Icon name="down" size={17} />
            </button>
          </div>
        </div>
        <Cover />
      </section>
      <div className="home-tools">
        <Walkthrough index={lesson} select={chooseLesson} />
        <section className="setup sheet" aria-labelledby="setup-title">
          <div className="setup-heading">
            <h2 id="setup-title" aria-live="polite">
              <span className="ready">
                <Icon name={data ? "check" : "prompt"} size={18} />
              </span>
              {error
                ? "Start your API"
                : data
                  ? `You're set up · ${trackLabel(data.track)}`
                  : "Checking your setup"}
            </h2>
            <div role="tablist" aria-label="Course day" onKeyDown={keyDown}>
              {levels.map((id) => (
                <button
                  key={id}
                  role="tab"
                  id={`tab-${id}`}
                  aria-controls={`panel-${id}`}
                  aria-selected={id === level}
                  tabIndex={id === level ? 0 : -1}
                  onClick={() => select(id)}
                >
                  Level {id} (Day {id - 1})
                </button>
              ))}
            </div>
          </div>
          {error && (
            <p className="notice" role="status">
              The API isn’t responding. Start it, then{" "}
              <button className="text-button" onClick={refresh}>
                retry
              </button>
              .
            </p>
          )}
          {levels.map((id) => (
            <DayPanel
              key={id}
              level={id}
              selected={id === level}
              track={data?.track}
              offline={Boolean(error)}
            />
          ))}
        </section>
      </div>
      <section className="work-loop" aria-labelledby="where-title">
        <h2 id="where-title">Where does the work happen?</h2>
        <p>
          You’ll use three places for one task. Write the change, try it as a user, then decide if it’s ready
          to share.
        </p>
        <ol>
          <li>
            <h3>
              <Icon name="code" />
              VS Code
            </h3>
            <p>
              Open the whole project. Use Copilot Chat to save rules and edit one server, Java or Python. You
              choose which commands to approve. Check the files Copilot changed.
            </p>
          </li>
          <li>
            <h3>
              <Icon name="board" />
              Case desk
            </h3>
            <p>
              Use the <a href="#board">case board</a> to try the button. It calls the API, the part of the
              server that receives requests. The <a href="#kit">kit tracker</a> checks your files. The{" "}
              <a href="#feed">feed inspector</a> checks sample data.
            </p>
          </li>
          <li>
            <h3>
              <Icon name="branch" />
              Your GitHub fork
            </h3>
            <p>
              A fork is your copy of the project. On Day 2, open a pull request to your fork’s main branch.
              Review the changes and check results there. A person still decides whether to merge.
            </p>
          </li>
        </ol>
        <details className="fork-help sheet">
          <summary>
            <Icon name="branch" />
            How do I fork and clone this lab?
            <Icon name="down" size={18} />
          </summary>
          <div>
            <p>
              Already have a fork? A fresh Day 1 copy starts at <strong>0 of 7</strong> in{" "}
              <a href="#kit">Kit tracker</a>. If you see completed items before you start,{" "}
              <a href={`${course}/tree/main#check-an-existing-day-1-copy`} target="_blank" rel="noreferrer">
                check your existing copy
              </a>
              . Keep any work you’ve already done.
            </p>
            <ol>
              <li>
                Sign in to GitHub. Open the original{" "}
                <a href={`${course}/tree/main`} target="_blank" rel="noreferrer">
                  pradofernando/CMS-Copilot-Advanced-lab
                </a>{" "}
                on <code>main</code>.
              </li>
              <li>
                Choose{" "}
                <a href={`${course}/fork`} target="_blank" rel="noreferrer">
                  Fork
                </a>
                , select your account as Owner, keep the name, leave “Copy the main branch only” checked and
                choose <strong>Create fork</strong>.
              </li>
              <li>
                On your fork, select <strong>Code → HTTPS</strong>. Copy the address with your username, not
                the instructor’s. In a terminal, replace <code>YOUR-FORK-URL</code> before running these
                commands:
                <CopyLine
                  label="clone commands"
                  codeBlock
                  prompt={
                    "git clone YOUR-FORK-URL cms-copilot-advanced-lab\ncd cms-copilot-advanced-lab\ncode ."
                  }
                />
              </li>
              <li>
                Or use <strong>Git: Clone</strong> in VS Code with the same address. Open the folder that
                contains <code>api</code>, <code>api-python</code>, <code>labs</code> and <code>web</code>{" "}
                together.
              </li>
              <li>
                In Chat, choose <strong>Lab Setup</strong> and send <strong>Set me up for Level 2.</strong>{" "}
                Choose one track and review each command before approving it.
              </li>
            </ol>
            <GuideImage
              name="guide-setup"
              alt="Open the root with both API folders, labs and web. Choose Lab Setup in Chat and send Set me up for Level 2."
            />
            <p>
              Use <code>origin</code> for your own fork. The instructor’s repository is <code>upstream</code>,
              for catch-up only.{" "}
              <a href={`${course}/tree/main#clone-without-a-fork`} target="_blank" rel="noreferrer">
                Can’t fork? Follow the local-only steps.
              </a>
            </p>
          </div>
        </details>
        <p className="safety-note">
          <Icon name="shield" size={19} />
          <span>
            <strong>Training only.</strong> All cases are fictional. Keep real member data, credentials and
            private code out of the lab.
          </span>
        </p>
      </section>
    </>
  );
}
