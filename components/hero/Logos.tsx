// Tracés reconstruits d'après l'aperçu Figma : à remplacer par l'export SVG original.
const C = "M249 187A217 216 0 0 0 249 619V551A142 144.5 0 0 1 249 262Z";
const E =
  "M456 187A205 213 0 0 1 658 437H336A121 112 0 0 0 456 549C500 549 538 528 556 490H649C618 570 545 621 456 621C335 621 248 528 248 405L250 367H571C571 305 520 262 456 262Z";
const R =
  "M756 189H844V252C870 208 915 182 972 182V274H940C880 274 844 310 844 380V617H756Z";
const B =
  "M1536 42H1625V252C1660 208 1712 181 1775 181C1890 181 1978 280 1978 403C1978 526 1890 625 1775 625C1712 625 1660 600 1625 557V617H1536ZM1625 403A131.5 145 0 0 0 1888 403A131.5 145 0 0 0 1625 403Z";
const U =
  "M2360 189H2448V435C2448 505 2490 548 2555 548C2620 548 2665 505 2665 435V189H2753V617H2665V569C2635 604 2590 624 2537 624C2430 624 2360 555 2360 450Z";
const M =
  "M2871 189H2959V238C2990 202 3035 181 3088 181C3157 181 3212 212 3242 268C3272 212 3327 181 3393 181C3500 181 3568 250 3568 355V617H3480V370C3480 300 3436 257 3371 257C3307 257 3264 300 3264 370V617H3176V370C3176 300 3132 257 3067 257C3002 257 2959 300 2959 370V617H2871Z";

type LogoProps = { className?: string };

export function Wordmark({ className }: LogoProps) {
  return (
    <svg className={className} viewBox="32 42 3536 583" fill="currentColor" role="img" aria-label="Cerebrum">
      <path d={C} />
      <path d={E} />
      <path d={R} />
      <path d={E} transform="translate(784)" />
      <path d={B} fillRule="evenodd" />
      <path d={R} transform="translate(1309)" />
      <path d={U} />
      <path d={M} />
    </svg>
  );
}

export function Monogram({ className }: LogoProps) {
  return (
    <svg className={className} viewBox="32 187 630 434" fill="currentColor" aria-hidden="true">
      <path d={C} />
      <path d={E} />
    </svg>
  );
}
