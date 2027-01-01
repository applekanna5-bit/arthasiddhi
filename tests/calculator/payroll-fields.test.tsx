import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { PayrollFields, payrollErrors } from "../../components/calculator/PayrollFields";

const valid = { salary: "52000.50", deductions: "500", withheld: "0", months: "12" };
function render(changes: Partial<typeof valid>) {
  const inputs = { ...valid, ...changes };
  return renderToStaticMarkup(<PayrollFields inputs={inputs} errors={payrollErrors(inputs)} onChange={() => {}} />);
}

describe("Payroll input feedback", () => {
  it.each(["", "-1", "1.5", "13"])("links invalid months (%s) to the correction", months => {
    const html = render({ months });
    expect(html.match(/aria-invalid="true"/g)).toHaveLength(1);
    const id = html.match(/aria-describedby="([^"]+-months-error)"/)?.[1];
    expect(id).toBeTruthy();
    expect(html).toContain(`id="${id}" role="alert"`);
    expect(html).toContain("whole number from 0 to 12");
  });

  it("shows independent errors and avoids a misleading comparison when salary is missing", () => {
    const html = render({ salary: "", withheld: "-1" });
    expect(html).toMatch(/aria-describedby="[^"]+-salary-error"/);
    expect(html).toMatch(/aria-describedby="[^"]+-withheld-error"/);
    expect(html).not.toContain("cannot exceed");
  });

  it("associates excessive deductions with the deductions input", () => {
    const html = render({ deductions: "52001" });
    expect(html).toMatch(/aria-describedby="[^"]+-deductions-error"/);
    expect(html).toContain("cannot exceed monthly gross cash salary");
  });

  it.each(["0", "12"])("clears error links for valid amounts and %s months", months => {
    const html = render({ months, deductions: valid.salary });
    expect(html).not.toMatch(/aria-invalid|aria-describedby/);
  });
});
