export function BrandMark({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className={`brand-mark${inverse ? " brand-mark--inverse" : ""}`}>
      <span>Gather</span>
      <span aria-hidden="true" className="brand-mark__sprout">
        <i />
        <i />
      </span>
    </span>
  );
}
