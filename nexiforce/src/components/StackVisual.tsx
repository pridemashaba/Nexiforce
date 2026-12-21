/**
 * Hero illustration: a business's data, application and website drawn as three
 * connected layers, with growth rising from the top one.
 * Coordinates are isometric: x runs down-right, y runs down-left, z runs up.
 */
const COS = 0.866;
const SIN = 0.5;
const ORIGIN_X = 212;
const SIZE = 236;
const DEPTH = 16;

type Point = [x: number, y: number, z?: number];

const project = ([x, y, z = 0]: Point, top: number) =>
  `${(ORIGIN_X + (x - y) * COS).toFixed(1)},${(top + (x + y) * SIN - z).toFixed(1)}`;

const polygon = (points: Point[], top: number) => points.map((p) => project(p, top)).join(" ");

const plane = (top: number) => `matrix(${COS} ${SIN} ${-COS} ${SIN} ${ORIGIN_X} ${top})`;

function Slab({ top, face, left, right }: { top: number; face: string; left: string; right: string }) {
  const s = SIZE;
  return (
    <>
      <polygon points={polygon([[0, s], [s, s], [s, s, -DEPTH], [0, s, -DEPTH]], top)} fill={left} />
      <polygon points={polygon([[s, 0], [s, s], [s, s, -DEPTH], [s, 0, -DEPTH]], top)} fill={right} />
      <polygon points={polygon([[0, 0], [s, 0], [s, s], [0, s]], top)} fill={face} />
    </>
  );
}

function Bar({ x, y, height, top }: { x: number; y: number; height: number; top: number }) {
  const w = 30;
  return (
    <>
      <polygon points={polygon([[x, y + w], [x + w, y + w], [x + w, y + w, height], [x, y + w, height]], top)} fill="#0878F9" />
      <polygon points={polygon([[x + w, y], [x + w, y + w], [x + w, y + w, height], [x + w, y, height]], top)} fill="#0B5ED7" />
      <polygon points={polygon([[x, y, height], [x + w, y, height], [x + w, y + w, height], [x, y + w, height]], top)} fill="#5DB4FF" />
    </>
  );
}

function Label({ top, title }: { top: number; title: string }) {
  const y = top + SIZE * SIN;
  const x = ORIGIN_X + SIZE * COS;
  return (
    <>
      <line x1={x + 6} y1={y} x2={x + 30} y2={y} stroke="#7CC0FF" strokeWidth="1.5" />
      <text x={x + 38} y={y + 7} fill="#FFFFFF" fontSize="21" fontWeight="700">{title}</text>
    </>
  );
}

const TOPS = { website: 92, application: 206, data: 320 };
const CORNERS: Point[] = [[SIZE, 0], [0, SIZE]];

function Flow({ from, to }: { from: number; to: number }) {
  return CORNERS.map((corner, i) => {
    const [x1, y1] = project(corner, to).split(",");
    const [x2, y2] = project([corner[0], corner[1], -DEPTH], from).split(",");
    return <line key={i} className="stack-flow" x1={x1} y1={y1} x2={x2} y2={y2} stroke="#19C8F5" strokeWidth="2" strokeLinecap="round" />;
  });
}

export default function StackVisual() {
  const { website, application, data } = TOPS;
  return (
    <svg
      viewBox="0 36 582 544"
      role="img"
      aria-label="Three connected layers of a business: organised data at the base, an application in the middle and a website on top, with rising bars showing growth."
      className="h-auto w-full"
    >
      {/* Data */}
      <g className="stack-layer">
        <Slab top={data} face="#14305F" left="#0B2145" right="#0E2850" />
        <g transform={plane(data)}>
          <rect x="16" y="16" width="204" height="204" rx="6" fill="#0B2145" />
          {Array.from({ length: 7 }, (_, row) =>
            [0, 1, 2].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={26 + col * 64}
                y={28 + row * 27}
                width={col === 0 ? 40 : 54}
                height="14"
                rx="3"
                fill={col === 0 ? "#0878F9" : "#3A5C92"}
              />
            ))
          )}
        </g>
        <Label top={data} title="Data" />
      </g>

      {/* Application */}
      <g className="stack-layer">
        <Flow from={application} to={data} />
        <Slab top={application} face="#1D4482" left="#123060" right="#17396F" />
        <g transform={plane(application)}>
          <rect x="16" y="16" width="92" height="204" rx="6" fill="#14305F" />
          <rect x="120" y="16" width="100" height="96" rx="6" fill="#14305F" />
          <rect x="120" y="124" width="100" height="96" rx="6" fill="#0878F9" />
          {[134, 158, 182].map((y, i) => (
            <rect key={y} x="28" y={y} width={[68, 52, 60][i]} height="11" rx="3" fill="#5B82C0" />
          ))}
          <path d="M158 187l25 7-15.5-52.5" fill="none" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <Label top={application} title="Application" />
      </g>

      {/* Website */}
      <g className="stack-layer">
        <Flow from={website} to={application} />
        <Slab top={website} face="#FFFFFF" left="#A9C3E6" right="#C6D8F0" />
        <g transform={plane(website)}>
          <rect width={SIZE} height="26" fill="#DCE8F7" />
          {[14, 28, 42].map((x) => <circle key={x} cx={x} cy="13" r="4" fill="#7E9CC6" />)}
          <rect x="18" y="124" width="92" height="15" rx="3" fill="#06152F" />
          <rect x="18" y="146" width="66" height="15" rx="3" fill="#06152F" />
          <rect x="18" y="174" width="84" height="7" rx="3" fill="#A9BAD3" />
          <rect x="18" y="194" width="58" height="22" rx="5" fill="#0878F9" />
          <rect x="128" y="124" width="90" height="92" rx="6" fill="#EAF3FE" />
        </g>
        <Bar x={40} y={56} height={34} top={website} />
        <Bar x={92} y={56} height={66} top={website} />
        <Bar x={144} y={56} height={104} top={website} />
        <Label top={website} title="Website" />
      </g>
    </svg>
  );
}
