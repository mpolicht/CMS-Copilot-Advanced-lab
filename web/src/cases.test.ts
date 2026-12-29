import { expect, it } from "vitest";
import { lanesFor, matchesCase, turnaround, type PriorAuthRequest } from "./cases";

it("finds the walkthrough case by number without also matching cases 10 and 11", () => {
  const cases = [1, 10, 11].map((id) => ({
    id,
    serviceCode: "LAB-01",
    serviceDescription: "Mobility assessment",
  }));
  for (const input of ["PA-001", "  pa1 ", "1"]) {
    expect(cases.filter((item) => matchesCase(item, input)).map((item) => item.id)).toEqual([1]);
  }
});

it("searches service codes and descriptions without case sensitivity", () => {
  const item = { id: 3, serviceCode: "LAB-03", serviceDescription: "Imaging review" };
  expect(matchesCase(item, "IMAGING")).toBe(true);
  expect(matchesCase(item, " lab-03 ")).toBe(true);
  expect(matchesCase(item, "therapy")).toBe(false);
  expect(matchesCase(item, "")).toBe(true);
});

it("shows the extra lane only after the first withdrawal", () => {
  expect(lanesFor([{ status: "PENDED" }])).not.toContain("WITHDRAWN");
  expect(lanesFor([{ status: "WITHDRAWN" }])).toContain("WITHDRAWN");
});

it("stops an expedited clock at the decision, not at the current time", () => {
  const request: PriorAuthRequest = {
    id: 1,
    memberId: "SYN-M-000101",
    requestingNpi: "9000000101",
    serviceCode: "LAB-01",
    serviceDescription: "Mobility assessment",
    status: "APPROVED",
    priority: "EXPEDITED",
    targetHours: 72,
    history: [],
    submittedAt: "2026-01-01T00:00:00Z",
    decidedAt: "2026-01-02T12:00:00Z",
  };
  expect(turnaround(request, Date.parse("2026-01-05T00:00:00Z"))).toMatchObject({ hours: 36, percent: 50 });
});
