export function ImpactStat({ value, label }) {
  return (
    <div>
      <dt className="text-4xl font-semibold text-white">{value}</dt>
      <dd className="mt-2 text-xs uppercase tracking-wide text-neutral-400">
        {label}
      </dd>
    </div>
  );
}