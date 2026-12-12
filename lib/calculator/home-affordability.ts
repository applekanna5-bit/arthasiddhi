export interface HomeAffordabilityInputs {
  monthlyIncome: number;
  existingEmis: number;
  livingExpenses: number;
  downPayment: number;
  annualInterestRate: number;
  tenureYears: number;
  maxDebtRatio: number;
}
export function calculateHomeAffordability(input: HomeAffordabilityInputs) {
  const { monthlyIncome, existingEmis, livingExpenses, downPayment, annualInterestRate, tenureYears, maxDebtRatio } = input;
  if (Object.values(input).some(value => !Number.isFinite(value) || value < 0)) throw new Error("Enter finite, non-negative values.");
  if (monthlyIncome <= 0 || annualInterestRate > 100 || maxDebtRatio > 100 || tenureYears <= 0 || tenureYears > 50 || !Number.isInteger(tenureYears * 12)) throw new Error("Check income, rate, debt ratio and tenure (whole months, up to 50 years).");
  const affordableEmi = Math.max(0, Math.min(monthlyIncome * maxDebtRatio / 100 - existingEmis, monthlyIncome - existingEmis - livingExpenses));
  const months = tenureYears * 12;
  const rate = annualInterestRate / 1200;
  const loanAmount = affordableEmi * (rate === 0 ? months : -Math.expm1(-months * Math.log1p(rate)) / rate);
  const propertyBudget = loanAmount + downPayment;
  if (!Number.isFinite(propertyBudget)) throw new Error("Entered amounts are too large.");
  return { affordableEmi, loanAmount, propertyBudget, remainingIncome: monthlyIncome - existingEmis - livingExpenses - affordableEmi };
}
