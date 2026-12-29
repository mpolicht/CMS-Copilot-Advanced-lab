import { useState } from "react";
import { Icon } from "../ui";
import { lessons, type Lesson } from "./lessons";

function Example({ lesson }: { lesson: Lesson }) {
  const [choice, setChoice] = useState(lesson.options[0]);
  return (
    <section className="example" aria-label={lesson.example}>
      <div className="example-top">
        <h4>{lesson.example}</h4>
        <span>Preview only</span>
      </div>
      <div role="group" aria-label="Compare examples" className="example-options">
        {lesson.options.map((option) => (
          <button key={option.label} aria-pressed={choice === option} onClick={() => setChoice(option)}>
            {option.label}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div key={choice.label} className="example-result">
          <code>{choice.sample}</code>
          <strong>
            <Icon name="arrow" size={17} />
            {choice.outcome}
          </strong>
          <p>{choice.explanation}</p>
        </div>
      </div>
    </section>
  );
}

export function Walkthrough({
  index,
  select,
}: {
  index: number;
  select: (index: number, focusTitle?: boolean) => void;
}) {
  const lesson = lessons[index];
  if (!lesson) throw new Error("Unknown lesson");
  const next = lessons[index + 1];
  return (
    <section className="walkthrough sheet" aria-labelledby="guide-title">
      <div className="guide-heading">
        <h2 id="guide-title" tabIndex={-1}>
          Lab walkthrough
        </h2>
        <span className="step-count" aria-live="polite" aria-atomic="true">
          Topic {index + 1} of {lessons.length}
          <span className="sr-only">: {lesson.title}</span>
        </span>
      </div>
      <ol className="route" aria-label="Walkthrough steps">
        {lessons.map((item, position) => (
          <li key={item.name} className={position < index ? "earlier" : ""}>
            <button
              onClick={() => select(position, false)}
              aria-current={position === index ? "step" : undefined}
              aria-controls="lesson"
            >
              <span>
                <Icon name={item.icon} size={20} />
              </span>
              {item.name}
            </button>
          </li>
        ))}
      </ol>
      <article id="lesson" className="lesson" key={lesson.name} aria-labelledby="lesson-title">
        <h3 id="lesson-title">{lesson.title}</h3>
        <p>{lesson.intro}</p>
        <Example lesson={lesson} />
        <details className="deeper">
          <summary>
            {lesson.question}
            <Icon name="down" size={18} />
          </summary>
          <ol>
            {lesson.steps.map(([title, description]) => (
              <li key={title}>
                <h4>{title}</h4>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </details>
        <a className="text-button" href={lesson.action.href}>
          {lesson.action.label}
          <Icon name="upRight" size={16} />
        </a>
      </article>
      <footer className="guide-footer">
        <button className="text-button" disabled={!index} onClick={() => select(index - 1)}>
          <Icon name="back" size={16} />
          Back
        </button>
        {next ? (
          <button className="primary" onClick={() => select(index + 1)}>
            Next: {next.name}
            <Icon name="arrow" size={17} />
          </button>
        ) : (
          <a className="primary" href="#kit">
            Check your kit
            <Icon name="arrow" size={17} />
          </a>
        )}
      </footer>
    </section>
  );
}
