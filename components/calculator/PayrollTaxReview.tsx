"use client";
import {useState} from "react";
import {estimatePayrollTax} from "@/lib/calculator/payroll-tax-estimate";
const money=(n:number)=>n.toLocaleString("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:2});
export function PayrollTaxReview({oldTax,newTax,annualCashSalary}:{oldTax:number;newTax:number;annualCashSalary:number}) {
 const [inputs,setInputs]=useState({salary:String(Math.round(annualCashSalary/12)),deductions:"0",withheld:"0",months:"12"});
 const fields=[["salary","Expected monthly gross cash salary (₹)"],["deductions","Monthly employee PF and other non-tax payroll deductions (₹)"],["withheld","Income tax already deducted this tax year (₹)"],["months","Remaining payroll months (0–12)"]] as const;
 let results: {label:string;estimate:ReturnType<typeof estimatePayrollTax>}[]=[];
 let error="";
 try {
  if(Object.values(inputs).some(v=>v.trim()==="")) throw new Error("Complete all payroll inputs.");
  const common={monthlyCashSalary:Number(inputs.salary),monthlyNonTaxDeductions:Number(inputs.deductions),taxAlreadyWithheld:Number(inputs.withheld),remainingPayrollMonths:Number(inputs.months)};
  results=[{label:"Old regime",estimate:estimatePayrollTax({...common,annualTax:oldTax})},{label:"New regime",estimate:estimatePayrollTax({...common,annualTax:newTax})}];
 } catch(e){error=e instanceof Error?e.message:"Unable to estimate payroll.";}
 return <section className="space-y-4 rounded-xl border p-4">
 <h3 className="text-lg font-semibold">Monthly TDS and take-home estimate</h3>
 <p className="text-sm">Use the same tax year for annual tax and tax already deducted. Monthly salary initially uses annual cash salary divided by 12; replace it with your actual expected monthly cash pay excluding employer-only costs and irregular bonuses. Do not include TDS in non-tax deductions. Both scenarios use the same payroll inputs.</p>
 <div className="grid gap-3 sm:grid-cols-2">{fields.map(([key,label])=><label key={key} className="block text-sm">{label}<input type="number" min="0" max={key==="months"?12:undefined} step={key==="months"?1:"any"} className="mt-1 block w-full rounded border bg-transparent p-2" value={inputs[key]} onChange={e=>setInputs(prev=>({...prev,[key]:e.target.value}))}/></label>)}</div>
 {error&&<p role="alert">{error}</p>}
 <p className="sr-only" role="status" aria-atomic="true">{results.map(({label,estimate}) =>
   estimate.estimatedMonthlyTds === null
     ? label + ": no payroll months remain."
     : label + ": monthly TDS " + money(estimate.estimatedMonthlyTds) + (estimate.estimatedMonthlyTakeHome === null ? "." : ", take-home " + money(estimate.estimatedMonthlyTakeHome) + ".")
 ).join(" ")}</p>
 <div className="grid gap-3 sm:grid-cols-2">{results.map(({label,estimate:r})=><div key={label} className="space-y-2 rounded border p-3"><h4 className="font-semibold">{label}</h4><p>Remaining annual tax: {money(r.remainingTax)}</p><p>Excess withholding: {money(r.excessWithholding)}</p><p>Estimated monthly TDS: {r.estimatedMonthlyTds===null?"No payroll months remain":money(r.estimatedMonthlyTds)}</p><p className="font-semibold">Estimated monthly take-home: {r.estimatedMonthlyTakeHome===null?"Not applicable":money(r.estimatedMonthlyTakeHome)}</p>{r.withholdingExceedsAvailableCash&&<p role="alert">Estimated tax exceeds available monthly cash. Review with payroll.</p>}</div>)}</div>
 <p className="text-sm">Educational estimate only. Actual employer withholding may differ. Excess withholding is not a guaranteed refund.</p>
 </section>;
}
