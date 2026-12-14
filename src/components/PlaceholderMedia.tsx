type Props = {
  label: string;
  accent?: string;
  className?: string;
  pattern?: string;
};

/** Temporary stand-in until real project photography is supplied. */
export function PlaceholderMedia({
  label,
  accent = "#111111",
  className = "",
  pattern = "grid",
}: Props) {
  return (
    <div
      className={`placeholder-media ${className}`}
      style={{ ["--ph-accent" as string]: accent }}
      role="img"
      aria-label={`${label} — placeholder`}
    >
      <div className={`placeholder-media__field placeholder-media__field--${pattern}`} />
      <span className="placeholder-media__label">{label}</span>
    </div>
  );
}
