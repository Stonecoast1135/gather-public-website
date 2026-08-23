export function PhoneFrame({
  eyebrow,
  title,
  items,
  status,
  className = "",
}: {
  eyebrow: string;
  title: string;
  items: string[];
  status?: string;
  className?: string;
}) {
  return (
    <div className={`phone-frame ${className}`.trim()}>
      <div aria-hidden="true" className="phone-frame__speaker" />
      <div className="phone-frame__screen">
        <p>{eyebrow}</p>
        <h3>{title}</h3>
        <div className="phone-frame__route" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <ol>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
        {status ? <span className="phone-frame__status">{status}</span> : null}
      </div>
    </div>
  );
}
