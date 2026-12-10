"use client";
import { useState } from "react";
import { RuleDrivenCalculator } from "./RuleDrivenCalculator";
import { StructuredSalaryReview } from "./StructuredSalaryReview";
import { SalaryTaxComparison } from "./SalaryTaxComparison";
const modes = [{id:"basic",title:"Basic tax calculation",description:"I already know my taxable income."},{id:"salary",title:"Salary tax comparison",description:"Compare regimes using annual or monthly salary."},{id:"detailed",title:"Detailed salary and deductions",description:"For resident individuals below 60: eligible deductions, TDS and take-home estimates."}] as const;
export function TaxReviewModes() {
 const [mode,setMode]=useState<typeof modes[number]["id"]>("basic");
 return <div className="min-w-0 space-y-6">
 <fieldset className="min-w-0"><legend className="mb-3 font-semibold">Choose how to calculate your tax</legend>
 <div className="grid gap-3 md:grid-cols-3">{modes.map(item=><label key={item.id} className={`flex cursor-pointer items-start gap-3 rounded-xl border bg-white p-4 ${mode===item.id?"border-teal-700 ring-1 ring-teal-700":"border-slate-200"}`}><input className="mt-1" type="radio" name="tax-calculation-mode" checked={mode===item.id} onChange={()=>setMode(item.id)}/><span className="min-w-0"><span className="block font-semibold">{item.title}</span><span className="mt-1 block text-sm text-slate-600">{item.description}</span></span></label>)}</div></fieldset>
 <div hidden={mode!=="basic"}><RuleDrivenCalculator slug="income-tax"/></div>
 <div hidden={mode!=="salary"}><SalaryTaxComparison/></div>
 <div hidden={mode!=="detailed"}><StructuredSalaryReview/></div>
 </div>;
}
