import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import * as api from "./api";
import { Feed } from "./Feed";
import { Kit } from "./Kit";

afterEach(() => vi.restoreAllMocks());

function respondWith(data: unknown) {
  vi.spyOn(api, "useRead").mockReturnValue({ data, error: "", refresh: vi.fn() });
}

it("links identical statuses to their own XML records, skipping commented-out requests", () => {
  const request = "<authorization><authStatus>PENDED</authStatus></authorization>";
  respondWith({
    xml: ["<vendorExport>", request, "<!--", request, "-->", "", request, "</vendorExport>"].join("\r\n"),
    records: [{ authStatus: "PENDED" }, { authStatus: "PENDED" }],
    valid: true,
    error: null,
  });
  const html = renderToStaticMarkup(<Feed />);
  const targets = [...html.matchAll(/aria-controls="(xml-line-\d+)"[^>]*>PENDED<\/button>/g)];
  expect(targets.map((match) => match[1])).toEqual(["xml-line-2", "xml-line-7"]);
});

it("keeps field jumps available alongside the schema error when a status is misspelled", () => {
  respondWith({
    xml: "<vendorExport><authorization>\n<requestId>3</requestId>\n<authStatus>PENDNG</authStatus>\n</authorization></vendorExport>",
    records: [{ requestId: "3", authStatus: "PENDNG" }],
    valid: false,
    error: { line: 3, message: "Invalid status" },
  });
  const html = renderToStaticMarkup(<Feed />);
  expect(html).toContain("Show line 3");
  expect(html).toMatch(/aria-controls="xml-line-2"[^>]*>3<\/button>/);
  expect(html).toMatch(/aria-controls="xml-line-3"[^>]*>PENDNG<\/button>/);
});

it("previews only the known kit labels and progress, never unrecognized data from the API", () => {
  respondWith([
    ...[
      ".github/copilot-instructions.md",
      ".github/instructions/python.instructions.md",
      ".github/instructions/typescript.instructions.md",
      ".github/skills/add-endpoint/SKILL.md",
    ].map((path) => ({ path, valid: true, present: true })),
    { path: ".github/agents/cms-reviewer.agent.md", present: true, valid: false, log: "private-log" },
    { path: "private-path", present: true, valid: true },
  ]);
  const html = renderToStaticMarkup(<Kit section={undefined} />);
  expect(html).toContain(
    "<span>Day 2 · Python · 4/7 · CMS Reviewer says Incomplete after Check files.</span>",
  );
  expect(html).not.toMatch(/private-log|private-path/);
});

it("uses the Day 1 Java track and reports a missing file differently from an incomplete one", () => {
  respondWith([
    { path: ".github/copilot-instructions.md", present: true, valid: true },
    { path: ".github/instructions/java.instructions.md", present: false, valid: false },
  ]);
  const html = renderToStaticMarkup(<Kit section={undefined} />);
  expect(html).toContain("<span>Day 1 · Java · 1/7 · Java rules show Missing after Check files.</span>");
});
