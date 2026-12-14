export default function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="RS Laptops logo"
      className="shrink-0"
    >
      <rect width="64" height="64" rx="14" fill="#080808" />
      <rect x="9" y="13" width="46" height="31" rx="6" fill="#DFE31D" />
      <circle cx="32" cy="18.6" r="1.7" fill="#080808" />
      <text
        x="32"
        y="39"
        fontFamily="Inter, Arial, Helvetica, sans-serif"
        fontSize="19"
        fontWeight="900"
        letterSpacing="-0.5"
        fill="#080808"
        textAnchor="middle"
      >
        RS
      </text>
      <rect x="15" y="48" width="34" height="4.5" rx="2.25" fill="#DFE31D" />
    </svg>
  );
}
