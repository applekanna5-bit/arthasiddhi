// Shared with the required-field check. Engine range errors use these same labels.
export const inputLabels = {
  income: "Taxable ordinary income",
  amount: "Amount",
  rate: "GST rate",
  wage: "Monthly EPF wage",
  opening: "Current EPF balance",
  employeeRate: "Employee contribution rate",
  employerRate: "Employer contribution rate",
  interest: "Assumed EPF annual interest rate",
  years: "Projection years",
  currentAge: "Current age",
  retirementAge: "Retirement age",
  corpus: "Current NPS corpus",
  contribution: "Monthly contribution",
  returnRate: "Expected annual return",
  increase: "Annual contribution increase",
  annuityAllocation: "Annuity allocation",
  annuityRate: "Assumed annuity rate",
} as const;

export function hasInputError(key: keyof typeof inputLabels, error: string | null) {
  return error?.startsWith(inputLabels[key] + " ") ?? false;
}
