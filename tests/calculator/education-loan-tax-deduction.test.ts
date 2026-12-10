import { describe, expect, it } from "vitest";
import { calculateEducationLoanDeduction as calc } from "../../lib/calculator/education-loan-tax-deduction";
describe("provisional education loan deduction", () => {
  it.each([1,8])("allows modeled eligible year %s", year => expect(calc("old", 240000, year, true, 500000).deduction).toBe(240000));
  it("excludes ninth year", () => expect(calc("old", 10000, 9, true, 500000).deduction).toBe(0));
  it("excludes new regime", () => expect(calc("new", 10000, 1, true, 500000).deduction).toBe(0));
  it("requires confirmed eligibility", () => expect(calc("old", 10000, 1, false, 500000).deduction).toBe(0));
  it("caps at remaining income", () => expect(calc("old", 10000, 1, true, 5000).deduction).toBe(5000));
  it.each([-1, NaN, Infinity])("rejects invalid interest %s", value => expect(() => calc("old", value, 1, true, 500000)).toThrow());
  it.each([0, 1.5, Infinity])("rejects invalid year %s", year => expect(() => calc("old", 10000, year, true, 500000)).toThrow());
});
