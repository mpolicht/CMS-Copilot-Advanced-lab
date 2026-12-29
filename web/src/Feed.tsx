import type { ReactNode } from "react";
import { useRead } from "./api";
import { GuideItem, Icon, LoadStatus, PageTitle } from "./ui";

type Summary = {
  xml: string;
  valid: boolean;
  error: { line: number; message: string } | null;
  records: Record<string, string>[];
};

function fieldLines(xml: string) {
  // The API parses the values. Index the flat export by record and tag, since values can repeat.
  const records: Map<string, number>[] = [];
  let record: Map<string, number> | undefined;
  let line = 1;
  const tokens = /<!--.*?-->|<!\[CDATA\[.*?\]\]>|<\?.*?\?>|<(\/?)([\w:.-]+)|\n/gs;
  for (const [token, closing, tag] of xml.matchAll(tokens)) {
    if (tag === "authorization") {
      record = closing ? undefined : new Map();
      if (record) records.push(record);
    } else if (tag && !closing) {
      record?.set(tag, line);
    }
    line += token.split("\n").length - 1;
  }
  return records;
}

function showLine(line: number) {
  const source = document.getElementById(`xml-line-${line}`);
  source?.focus({ preventScroll: true });
  source?.scrollIntoView({ block: "center", inline: "nearest" });
}

function FeedHelp({ question, children }: { question: string; children: ReactNode }) {
  return (
    <details className="feed-help">
      <summary>
        {question} <Icon name="down" size={16} />
      </summary>
      <div>{children}</div>
    </details>
  );
}

export function Feed() {
  const result = useRead<Summary>("/api/feed/summary");
  const feed = result.data;
  const lines = feed ? (feed.error ? feed.xml : feed.xml.trimEnd()).split(/\r?\n/) : [];
  const locations = feed ? fieldLines(feed.xml) : [];
  const errorLine = feed?.error?.line;
  const canShowLine = errorLine !== undefined && errorLine > 0 && errorLine <= lines.length;
  return (
    <>
      <PageTitle title="Feed inspector" action="Recheck feed" refresh={result.refresh}>
        <GuideItem icon="feed" title="Vendor file (XML)">
          Each <code>&lt;authorization&gt;</code> is one request. <strong>Recheck feed</strong> reads the
          saved file, not the Case board.
        </GuideItem>
        <GuideItem icon="kit" title="Parsed records">
          {feed?.records.length === 0
            ? "No cards means the app couldn’t read any requests. Check for missing or mismatched XML tags."
            : "These cards show the data without tags. Record 02 is the second entry, not case 2."}
        </GuideItem>
        <GuideItem icon="shield" title="Schema validation">
          <strong>PASS</strong> means the XML follows the vendor’s rules (XSD). Even readable XML can{" "}
          <strong>FAIL</strong> if a status isn’t allowed.
        </GuideItem>
        {feed?.error ? (
          <p>
            <strong>Start with the first error.</strong>{" "}
            {canShowLine && (
              <>
                Select <strong>Show line {errorLine}</strong> to find it.{" "}
              </>
            )}
            Fix the XML in VS Code, save it, then select <strong>Recheck feed</strong>.
          </p>
        ) : (
          <p>
            <strong>Try this:</strong> Select <code>PENDED</code> in Record 02 to highlight line 14 of the
            sample. <code>PENDED</code> is valid. <code>PENDNG</code> isn’t.
          </p>
        )}
      </PageTitle>
      {!feed ? (
        <LoadStatus {...result} />
      ) : (
        <>
          <p className="feed-intro">
            Compare the vendor’s sample XML with what the app could read. Catch mistakes before another system
            uses the data.
          </p>
          <div className="verdict sheet">
            <strong id="feed-result" className={feed.valid ? "pass" : "fail"}>
              <Icon name={feed.valid ? "check" : "close"} size={26} />
              {feed.valid ? "PASS" : "FAIL"}
            </strong>
            <div>
              <h2>Schema validation</h2>
              <p role="status" aria-labelledby="feed-result">
                {feed.error ? (
                  <>
                    <b>{canShowLine ? `Line ${errorLine}` : "First error"}:</b> {feed.error.message}
                  </>
                ) : (
                  <>
                    {feed.records.length === 1
                      ? "1 record matches"
                      : `All ${feed.records.length} records match`}{" "}
                    <code>vendor-export.xsd</code>. PASS means the file follows the rules, not that every
                    request was approved.
                  </>
                )}
              </p>
              {canShowLine && (
                <button className="text-button" onClick={() => showLine(errorLine)}>
                  Show line {errorLine}
                  <Icon name="down" size={16} />
                </button>
              )}
              <FeedHelp question="What does the schema check?">
                <p>
                  The schema (XSD) lists the required fields, their order and allowed values. For example,{" "}
                  <code>PENDED</code> is an allowed status, but <code>PENDNG</code> is not.
                </p>
                <p>
                  The app can still build and display a misspelled status. On Day 2 you add a separate XML
                  check to catch that kind of mistake before merging.
                </p>
              </FeedHelp>
            </div>
          </div>
          <div className="inspection">
            <section className="sheet source">
              <header className="feed-section">
                <h2>
                  <Icon name="feed" />
                  vendor-export.xml
                </h2>
                <p>Use the line numbers to find the same text in the saved file in VS Code.</p>
                <FeedHelp question="How do I read the tags?">
                  <p>
                    <code>&lt;vendorExport&gt;</code> holds the whole batch. Each{" "}
                    <code>&lt;authorization&gt;</code> block holds one request.
                  </p>
                  <code className="tag-example">
                    &lt;authStatus&gt;<b>PENDED</b>&lt;/authStatus&gt;
                  </code>
                  <p>
                    The first tag names the field. The text between the tags is its value: <b>PENDED</b> means
                    on hold. The slash marks the closing tag.
                  </p>
                  <p>
                    Edit <code>feeds/vendor-export.xml</code> in VS Code, save it, then select{" "}
                    <b>Recheck feed</b>. This won’t change any cases on the board.
                  </p>
                </FeedHelp>
              </header>
              <pre tabIndex={0} aria-label="XML source with line numbers">
                {lines.map((line, index) => {
                  const hasError = errorLine === index + 1;
                  return (
                    <span
                      key={index}
                      id={`xml-line-${index + 1}`}
                      className={hasError ? "fault" : ""}
                      tabIndex={-1}
                    >
                      <span aria-hidden="true">{index + 1}</span>
                      {line}
                      {"\n"}
                    </span>
                  );
                })}
              </pre>
            </section>
            <section className="parsed">
              <header className="feed-section">
                <h2>
                  Parsed records <span>{feed.records.length}</span>
                </h2>
                <p>
                  Each card is one request the app could read, even on FAIL. Select a value to find its XML
                  line.
                </p>
                <FeedHelp question="What do the fields mean?">
                  <dl>
                    <dt>requestId</dt>
                    <dd>Which request this is.</dd>
                    <dt>memberId</dt>
                    <dd>Which fictional member needs the service.</dd>
                    <dt>requestingNpi</dt>
                    <dd>The requesting provider’s National Provider Identifier (NPI).</dd>
                    <dt>serviceCode</dt>
                    <dd>Which service the provider requested.</dd>
                    <dt>authStatus</dt>
                    <dd>The request’s status when the file was created.</dd>
                  </dl>
                  <p>
                    <b>Example:</b> Record 02 is the second entry in the sample. Its <code>requestId</code> is
                    3, so it describes case <code>PA-003</code>.
                  </p>
                </FeedHelp>
              </header>
              {feed.records.length === 0 && <p>No records could be parsed.</p>}
              {feed.records.map((record, index) => (
                <article className="sheet" key={index}>
                  <h3>Record {String(index + 1).padStart(2, "0")}</h3>
                  <dl>
                    {Object.entries(record).map(([field, text]) => {
                      const line = locations[index]?.get(field);
                      return (
                        <div key={field}>
                          <dt>{field}</dt>
                          <dd>
                            {line && text.trim() ? (
                              <button
                                type="button"
                                className="field-jump"
                                aria-controls={`xml-line-${line}`}
                                title={`Show ${field} on XML line ${line}`}
                                onClick={() => showLine(line)}
                              >
                                {text}
                              </button>
                            ) : (
                              text
                            )}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                </article>
              ))}
            </section>
          </div>
        </>
      )}
    </>
  );
}
