type RouteLineProps = {
  variant?:
    | "hero"
    | "hero-mobile"
    | "journey"
    | "journey-tall"
    | "footer"
    | "wide"
    | "vertical"
    | "arc";
  className?: string;
};

const routePaths = {
  hero: "M8 112 C108 112 74 22 183 30 C274 37 219 155 337 144 C428 136 408 54 524 68 C620 79 582 172 704 173 C787 174 822 130 892 137",
  "hero-mobile":
    "M62 4 C62 76 22 86 26 166 C31 255 95 249 91 337 C88 417 54 433 60 516",
  journey:
    "M12 116 C105 116 108 26 224 36 C340 46 313 172 438 164 C551 157 536 55 662 66 C768 75 792 137 888 134",
  "journey-tall":
    "M92 58 C265 12 436 176 720 148 C852 135 850 350 670 404 C476 462 229 331 151 546 C85 727 364 736 512 692 C766 617 823 903 630 1007",
  footer: "M5 55 C104 4 178 96 270 47 C361 -1 446 87 552 39",
  wide: "M8 84 C132 10 218 146 353 74 C483 5 592 139 744 65 C836 20 862 50 892 43",
  vertical: "M56 8 C6 120 107 214 51 336 C2 442 98 533 55 652 C14 763 98 867 57 992",
  arc: "M8 145 C180 18 351 18 492 126 C620 225 748 172 892 58",
};

const viewBoxes = {
  hero: "0 0 900 210",
  "hero-mobile": "0 0 120 520",
  journey: "0 0 900 210",
  "journey-tall": "0 0 900 1060",
  footer: "0 0 560 100",
  wide: "0 0 900 170",
  vertical: "0 0 120 1000",
  arc: "0 0 900 220",
};

const nodes = {
  hero: [
    [183, 30],
    [337, 144],
    [704, 173],
  ],
  "hero-mobile": [
    [26, 166],
    [91, 337],
  ],
  journey: [
    [224, 36],
    [438, 164],
    [662, 66],
  ],
  "journey-tall": [
    [92, 58],
    [720, 148],
    [151, 546],
    [630, 1007],
  ],
  footer: [
    [270, 47],
    [552, 39],
  ],
  wide: [
    [218, 93],
    [483, 45],
    [744, 65],
  ],
  vertical: [
    [51, 336],
    [55, 652],
    [57, 992],
  ],
  arc: [
    [180, 65],
    [492, 126],
    [748, 154],
  ],
};

export function RouteLine({ variant = "hero", className = "" }: RouteLineProps) {
  return (
    <svg
      aria-hidden="true"
      className={`route-line route-line--${variant} ${className}`.trim()}
      preserveAspectRatio="none"
      viewBox={viewBoxes[variant]}
    >
      <path className="route-line__path route-line__path--shadow" d={routePaths[variant]} />
      <path className="route-line__path" d={routePaths[variant]} pathLength="1" />
      {nodes[variant].map(([cx, cy], index) => (
        <g className="route-line__node" key={`${cx}-${cy}`} style={{ "--node-index": index } as React.CSSProperties}>
          <circle className="route-line__node-ring" cx={cx} cy={cy} r="9" />
          <circle className="route-line__node-core" cx={cx} cy={cy} r="4.5" />
        </g>
      ))}
    </svg>
  );
}
