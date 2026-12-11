import { calculateLoanDetails, type LoanParams } from "../engine/loan";

export interface PrepaymentInputs {
  oneTimeAmount: number;
  oneTimeMonth: number;
  monthlyExtra: number;
}

export function calculateLoanPrepayment(params: LoanParams, inputs: PrepaymentInputs) {
  const baseline = calculateLoanDetails(params);
  const { oneTimeAmount, oneTimeMonth, monthlyExtra } = inputs;
  if (![oneTimeAmount, monthlyExtra].every(value => Number.isFinite(value) && value >= 0 && value <= 10000000000)) throw new Error("Enter valid non-negative prepayment amounts.");
  if (!Number.isInteger(oneTimeMonth) || oneTimeMonth < 1 || oneTimeMonth > params.tenureMonths) throw new Error("Choose a prepayment month within the original loan tenure.");
  if (!Number.isFinite(baseline.monthlyEmi)) throw new Error("The original loan estimate is unavailable for these inputs.");

  const monthlyRate = params.annualInterestRate / 1200;
  let balance = params.principal;
  let totalInterest = 0;
  let totalExtra = 0;
  const schedule: { month: number; regularPayment: number; interest: number; extraPayment: number; remainingBalance: number }[] = [];
  for (const original of baseline.amortizationSchedule) {
    if (balance <= 0) break;
    const interest = balance * monthlyRate;
    const regularPayment = original.month === params.tenureMonths ? balance + interest : Math.min(baseline.monthlyEmi, balance + interest);
    balance = Math.max(0, balance - (regularPayment - interest));
    const requestedExtra = monthlyExtra + (original.month === oneTimeMonth ? oneTimeAmount : 0);
    const extraPayment = Math.min(balance, requestedExtra);
    balance -= extraPayment;
    totalInterest += interest;
    totalExtra += extraPayment;
    schedule.push({ month: original.month, regularPayment, interest, extraPayment, remainingBalance: balance });
  }
  return {
    originalEmi: baseline.monthlyEmi,
    originalInterest: baseline.totalInterest,
    revisedInterest: totalInterest,
    interestSaved: Math.max(0, baseline.totalInterest - totalInterest),
    originalMonths: params.tenureMonths,
    revisedMonths: schedule.length,
    monthsSaved: params.tenureMonths - schedule.length,
    totalExtra,
    revisedTotalPayment: params.principal + totalInterest,
    schedule,
  };
}
