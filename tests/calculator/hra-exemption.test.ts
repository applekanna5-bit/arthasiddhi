import { describe, expect, it } from "vitest";
import { calculateHraExemption, type HraPeriod } from "../../lib/calculator/hra-exemption";

const base: HraPeriod = { eligibleSalary: 720_000, hraReceived: 360_000, rentPaid: 432_000, location: "Hyderabad", eligibleRentedOccupation: true };

describe("HRA exemption review engine", () => {
  it.each(["Mumbai", "Kolkata", "Delhi", "Chennai", "Hyderabad", "Pune", "Ahmedabad", "Bengaluru"] as const)("applies 50 percent in %s", location => {
    expect(calculateHraExemption("old", [{ ...base, location }]).exemptHra).toBe(360_000);
  });
  it("applies 40 percent elsewhere", () => {
    expect(calculateHraExemption("old", [{ ...base, location: "Other" }]).exemptHra).toBe(288_000);
  });
  it("caps exemption at actual HRA", () => {
    expect(calculateHraExemption("old", [{ ...base, hraReceived: 100_000 }]).exemptHra).toBe(100_000);
  });
  it("caps exemption at rent less ten percent of salary", () => {
    expect(calculateHraExemption("old", [{ ...base, rentPaid: 200_000 }]).exemptHra).toBe(128_000);
  });
  it.each([0, 50_000, 72_000])("allows no exemption when rent is %s", rentPaid => {
    expect(calculateHraExemption("old", [{ ...base, rentPaid }]).exemptHra).toBe(0);
  });
  it("excludes ineligible occupation", () => {
    expect(calculateHraExemption("old", [{ ...base, eligibleRentedOccupation: false }]).exemptHra).toBe(0);
  });
  it("excludes exemption under new regime", () => {
    expect(calculateHraExemption("new", [base])).toMatchObject({ exemptHra: 0, taxableHra: 360_000 });
  });
  it("calculates separate periods before aggregation", () => {
    const result = calculateHraExemption("old", [
      { ...base, eligibleSalary: 360_000, hraReceived: 180_000, rentPaid: 180_000 },
      { ...base, eligibleSalary: 420_000, hraReceived: 210_000, rentPaid: 240_000 },
    ]);
    expect(result).toMatchObject({ exemptHra: 342_000, taxableHra: 48_000 });
    expect(result.breakdown.map(item => item.exemptHra)).toEqual([144_000, 198_000]);
  });
  it("handles empty periods", () => {
    expect(calculateHraExemption("old", [])).toEqual({ exemptHra: 0, taxableHra: 0, breakdown: [] });
  });
  it.each([-1, NaN, Infinity])("rejects invalid rent %s", rentPaid => {
    expect(() => calculateHraExemption("old", [{ ...base, rentPaid }])).toThrow();
  });
  it("rejects invalid city", () => {
    expect(() => calculateHraExemption("old", [{ ...base, location: "Invalid" as HraPeriod["location"] }])).toThrow();
  });
  it("rejects invalid regime", () => {
    expect(() => calculateHraExemption("invalid" as "old", [base])).toThrow();
  });
});
