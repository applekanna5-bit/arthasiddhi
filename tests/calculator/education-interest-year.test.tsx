import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { EducationInterestYear } from "../../components/calculator/EducationInterestYear";

const render = (year: string) => renderToStaticMarkup(
  <EducationInterestYear year={year} onChange={() => {}} />
);

describe("Education interest payment year", () => {
  it("requires an explicit choice and explains when counting begins", () => {
    const html = render("");
    expect(html).toMatch(/<select[^>]*required/);
    expect(html).toMatch(/<option value="" selected="">Select the payment year/);
    expect(html).toContain("first paid interest as year 1");
    expect(html.match(/<option /g)).toHaveLength(10);
    expect(html).toMatch(/aria-describedby="([^"]+)-hint \1-status"/);
  });
  it("describes year eight as potentially eligible under the old regime", () => {
    const html = render("8");
    expect(html).toContain("Only the old regime");
    expect(html).not.toContain("period has ended");
  });
  it("explains the exclusion for year nine and later", () => {
    const html = render("9");
    expect(html).toContain("Year 9 or later");
    expect(html).toContain('role="status">The eight-year period has ended');
  });
});
