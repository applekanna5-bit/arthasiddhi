import * as React from "react";

export function EducationInterestYear({ year, onChange }: {
  year: string;
  onChange: (value: string) => void;
}) {
  const id = React.useId();
  return <div className="space-y-2 text-sm">
    <label className="block font-medium" htmlFor={id}>Education loan interest payment year</label>
    <p id={`${id}-hint`}>Count the tax year you first paid interest as year 1, even if you took out the loan earlier. Count every tax year after that. Under the old regime, eligible interest can qualify for up to eight tax years or until the interest is fully paid, whichever comes first.</p>
    <select id={id} required value={year} onChange={event => onChange(event.target.value)}
      aria-describedby={`${id}-hint ${id}-status`}
      className="block w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-3 text-base">
      <option value="">Select the payment year</option>
      {Array.from({ length: 8 }, (_, index) =>
        <option key={index} value={index + 1}>Year {index + 1}</option>)}
      <option value="9">Year 9 or later</option>
    </select>
    <p id={`${id}-status`} role="status">
      {!year ? "Choose a year before confirming your inputs." : year === "9"
        ? "The eight-year period has ended. Neither regime includes an education loan interest deduction."
        : "Only the old regime allows a deduction for eligible education loan interest."}
    </p>
  </div>;
}
