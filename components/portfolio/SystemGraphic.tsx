import Workflow from "./Workflow";

const tau = Math.PI * 2;
function project(theta: number, phi: number) {
  const x = Math.sin(theta) * Math.cos(phi);
  const y = Math.cos(theta);
  const z = Math.sin(theta) * Math.sin(phi);
  const pitch = 0.29;
  const roll = -0.22;
  const py = y * Math.cos(pitch) - z * Math.sin(pitch);
  const depth = y * Math.sin(pitch) + z * Math.cos(pitch);
  const scale = 116 + depth * 18;
  return {
    x: 219 + (x * Math.cos(roll) - py * Math.sin(roll)) * scale,
    y: 223 + (x * Math.sin(roll) + py * Math.cos(roll)) * scale,
    depth,
  };
}
const pathFor = (points: ReturnType<typeof project>[]) => points.map(({ x, y }, i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
const latitudes = Array.from({ length: 14 }, (_, i) => pathFor(Array.from({ length: 57 }, (_, j) => project((i + 1) * Math.PI / 15, j * tau / 56)))).join("");
const longitudes = Array.from({ length: 24 }, (_, i) => pathFor(Array.from({ length: 33 }, (_, j) => project(j * Math.PI / 32, i * tau / 24)))).join("");
const dots = Array.from({ length: 15 }, (_, i) => Array.from({ length: 40 }, (_, j) => project((i + 1) * Math.PI / 16, (j + i % 2 * 0.5) * tau / 40))).flat().filter(({ depth }) => depth > 0.04);
const dotPaths = Array.from({ length: 8 }, (_, band) => dots.filter(({ depth }) => Math.min(7, Math.floor(depth * 8)) === band).map(({ x, y }) => `M${x.toFixed(1)} ${y.toFixed(1)}h.01`).join(""));

export default function SystemGraphic() {
  return (
    <div className="pf-system-graphic">
      <div className="pf-graphic-orb" aria-hidden="true">
        <svg viewBox="0 0 425 465" fill="none" focusable="false">
          <defs>
            <radialGradient id="orb-halo">
              <stop stopColor="#325dff" stopOpacity=".4"/>
              <stop offset=".58" stopColor="#253eef" stopOpacity=".13"/>
              <stop offset="1" stopColor="#1c2ed8" stopOpacity="0"/>
            </radialGradient>
            <radialGradient id="orb-fill" cx=".62" cy=".35" r=".72">
              <stop stopColor="#2b63ff" stopOpacity=".55"/>
              <stop offset=".6" stopColor="#2945d0" stopOpacity=".26"/>
              <stop offset="1" stopColor="#273fdb" stopOpacity=".05"/>
            </radialGradient>
            <linearGradient id="orb-rim" x1="0" x2="1" y1="1" y2="0">
              <stop stopColor="#5855fc" stopOpacity=".4"/>
              <stop offset=".7" stopColor="#548bff" stopOpacity=".65"/>
              <stop offset="1" stopColor="#a5c9ff"/>
            </linearGradient>
            <pattern id="orb-grid" width="22" height="22" patternUnits="userSpaceOnUse">
              <path d="M22 0H0V22" stroke="#7999fb" strokeOpacity=".105"/>
            </pattern>
            <radialGradient id="grid-fade">
              <stop offset=".32" stopColor="#fff"/><stop offset="1" stopColor="#000"/>
            </radialGradient>
            <mask id="orb-mask"><ellipse cx="215" cy="228" rx="211" ry="206" fill="url(#grid-fade)"/></mask>
          </defs>
          <rect x="1" y="12" width="422" height="438" fill="url(#orb-grid)" mask="url(#orb-mask)"/>
          <circle className="pf-orb-glow" cx="219" cy="223" r="205" fill="url(#orb-halo)"/>
          <g transform="rotate(-27 219 223)" stroke="#6486e9">
            <ellipse cx="219" cy="223" rx="200" ry="103" opacity=".18"/>
            <ellipse cx="219" cy="223" rx="167" ry="78" opacity=".24" strokeDasharray="3 7"/>
            <circle cx="419" cy="223" r="2.8" fill="#9bc1ff" stroke="none"/>
            <circle cx="57" cy="241" r="2.2" fill="#9bc1ff" stroke="none" opacity=".7"/>
          </g>
          <circle cx="219" cy="223" r="118" fill="url(#orb-fill)" stroke="url(#orb-rim)" strokeWidth="1.2"/>
          <g stroke="#91b4ff" strokeWidth=".55">
            <path d={latitudes} opacity=".23"/>
            <path d={longitudes} opacity=".2"/>
          </g>
          <g stroke="#b9d1ff" strokeLinecap="round">
            {dotPaths.map((d, i) => <path key={i} d={d} strokeWidth={1.4 + i * .17} opacity={.35 + i * .077}/>)}
          </g>
          <path d="M12 222h53m304 0h46M219 39v38m0 293v36" stroke="#718dd6" opacity=".32" strokeDasharray="3 5"/>
          <path d="M33 105h10m-5-5v10m334 224h10m-5-5v10M77 344h10m-5-5v10m246-232h10m-5-5v10" stroke="#9bb6ff" opacity=".68"/>
          <circle cx="90" cy="157" r="1.8" fill="#a5c9ff"/>
          <circle cx="312" cy="76" r="1.3" fill="#a5c9ff"/>
          <circle cx="134" cy="363" r="1.5" fill="#a5c9ff"/>
          <circle cx="357" cy="277" r="1.8" fill="#a5c9ff"/>
        </svg>
        <p><span>FIG. 01</span> / AI WORKFLOW</p>
      </div>
      <Workflow />
    </div>
  );
}
