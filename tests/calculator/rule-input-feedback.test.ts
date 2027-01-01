import { describe, expect, it } from "vitest";
import { hasInputError, inputLabels } from "../../lib/calculator/rule-input-feedback";
import { assertInRange } from "../../lib/calculator/validation";

const keys = Object.keys(inputLabels) as (keyof typeof inputLabels)[];
describe("Calculator error associations", () => {
  it.each(keys)("marks only %s for a missing or out-of-range value", key => {
    const matches = (message: string) => keys.filter(k => hasInputError(k, message));
    expect(matches(inputLabels[key] + " is required.")).toEqual([key]);
    expect.assertions(2);
    try { assertInRange(-1, inputLabels[key], 0, 100); }
    catch (error) { expect(matches((error as Error).message)).toEqual([key]); }
  });
  it("does not mark all inputs for an unrelated error or after correction", () => {
    expect(keys.some(key => hasInputError(key, "Unable to calculate.") || hasInputError(key, null))).toBe(false);
  });
  it("links an age conflict to the retirement age", () => {
    expect(keys.filter(key => hasInputError(key, "Retirement age must be greater than current age."))).toEqual(["retirementAge"]);
  });
});
