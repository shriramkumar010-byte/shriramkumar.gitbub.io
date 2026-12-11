"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { SECTIONS, currentSection } from "./Nav";

/* One drawing per section, about the work that section describes. They are plain SVG, so they cost
   almost nothing. They sit on one fixed layer behind the page, and the one for the section being read
   shows whole: it is never cut by the edge of a section or of the screen. */

type SceneName = "home" | "about" | "experience" | "skills" | "projects" | "services" | "blog" | "contact";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

/** A line that draws itself. */
function Line({ d, i = 0, className = "" }: { d: string; i?: number; className?: string }) {
  return <path d={d} pathLength={1} className={`draw ${className}`} style={order(i)} />;
}

/** Lines of code shown as bars, like an editor's overview. Each row is [indent, ...widths]. */
function Code({ x, y, rows, gap = 30, from = 0 }: { x: number; y: number; rows: number[][]; gap?: number; from?: number }) {
  return rows.map(([indent, ...widths], r) => {
    let at = x + indent * 34;
    return widths.map((w, k) => {
      const bar = <rect key={`${r}-${k}`} x={at} y={y + r * gap} width={w} height={11} rx={5.5} className={`bar tone${(r + k) % 3}`} style={order(from + r + k * 0.4)} />;
      at += w + 12;
      return bar;
    });
  });
}

function Window({ x, y, w, h, i = 0, children }: { x: number; y: number; w: number; h: number; i?: number; children?: ReactNode }) {
  return (
    <g className="pop" style={order(i)}>
      <rect x={x} y={y} width={w} height={h} rx={14} className="pane" />
      <path d={`M${x} ${y + 40}h${w}`} />
      {[0, 1, 2].map((n) => <circle key={n} cx={x + 24 + n * 18} cy={y + 20} r={5} className="solid" />)}
      {children}
    </g>
  );
}

function Home() {
  return (
    <>
      <Code x={800} y={34} gap={36} rows={[
        [0, 90, 210, 160], [0, 130, 70, 240], [0], [0, 120, 350], [1, 110, 420], [1, 90, 460], [2, 100, 440], [2, 60, 80, 400],
        [2, 120, 430], [1, 60, 500], [1, 130, 440], [2, 110, 420], [2, 70, 480], [1, 120, 460], [1, 50, 500], [0, 140, 440], [0, 40, 560],
        [0], [0, 120, 200, 90], [1, 260, 60], [1, 120],
      ]} />
      <rect x={968} y={744} width={4} height={28} className="caret solid" />
    </>
  );
}

function About() {
  const steps = ["Scope", "Design", "Build", "Run"];
  return (
    <>
      <g transform="translate(0 -85)">
        <Line d="M690 170H1370" i={1} />
        {steps.map((s, n) => (
          <g key={s} className="pop" style={order(n * 3)}>
            <circle cx={690 + n * 215} cy={170} r={44} className="pane" />
            <text x={690 + n * 215} y={244} textAnchor="middle">{s}</text>
          </g>
        ))}
        <path d="M674 156h32M674 170h32M674 184h20" className="bold" />
        <path d="M886 190l38 -38 m-38 0h14v14h-14z M910 176h14v14h-14z" className="bold" />
        <path d="M1106 156l-14 14 14 14M1134 156l14 14-14 14" className="bold" />
        <path d="M1319 152h32v14h-32zM1319 174h32v14h-32z" className="bold" />
        <circle cx={690} cy={170} r={7} className="solid run" />
      </g>
      <Line d="M70 300c-40 0-40 60-40 130s0 70-24 70c24 0 24 0 24 70s0 130 40 130" i={4} className="bold" />
      <Line d="M1370 300c40 0 40 60 40 130s0 70 24 70c-24 0-24 0-24 70s0 130-40 130" i={4} className="bold" />
    </>
  );
}

function Experience() {
  const commits = [[1230, 70], [1230, 190], [1330, 290], [1330, 400], [1230, 350], [1140, 530], [1230, 610], [1230, 730]];
  return (
    <>
      <Line d="M1230 36V764" className="bold" />
      <Line d="M1230 190C1230 240 1330 230 1330 290V430C1330 490 1230 480 1230 540" i={4} className="bold" />
      <Line d="M1230 430C1230 480 1140 470 1140 530V560C1140 610 1230 590 1230 650" i={8} className="bold" />
      {commits.map(([x, y], n) => (
        <g key={n} className="pop" style={order(n * 2)}>
          <circle cx={x} cy={y} r={11} className="pane bold" />
          <rect x={x + 26} y={y - 5} width={[90, 130, 70, 60, 70, 60, 120, 80][n]} height={10} rx={5} className={`tone${n % 3} fill`} />
        </g>
      ))}
    </>
  );
}

function Skills() {
  const nodes = [[60, 120], [190, 60], [330, 150], [520, 70], [700, 140], [880, 60], [1060, 130], [1240, 70], [1390, 160], [90, 420], [40, 690], [230, 740], [480, 700], [680, 760], [900, 710], [1120, 750], [1300, 660], [1400, 420], [1340, 300]];
  const links = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [0, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18], [18, 8], [2, 9], [4, 6], [12, 14], [7, 18], [16, 15]];
  return (
    <>
      {links.map(([a, b], n) => <Line key={n} d={`M${nodes[a]}L${nodes[b]}`} i={n * 0.6} />)}
      {nodes.map(([x, y], n) => <circle key={n} cx={x} cy={y} r={n % 3 ? 9 : 15} className="pane bold pop" style={order(n * 0.7)} />)}
    </>
  );
}

function Projects() {
  return (
    <>
      <Window x={800} y={50} w={500} h={300}>
        <rect x={824} y={112} width={200} height={110} rx={8} className="tone2 fill" />
        <Code x={1048} y={118} rows={[[0, 150, 60], [0, 200], [0, 110]]} from={4} />
        {[0, 1, 2].map((n) => <rect key={n} x={824 + n * 154} y={248} width={138} height={78} rx={8} className={`tone${n} fill`} />)}
      </Window>
      <g className="pop" style={order(5)}>
        <rect x={1250} y={170} width={160} height={320} rx={26} className="pane" />
        <path d="M1310 190h40" className="bold" />
        <rect x={1268} y={214} width={124} height={90} rx={10} className="tone1 fill" />
        <Code x={1268} y={326} rows={[[0, 110], [0, 80], [0, 100]]} gap={26} from={8} />
        <rect x={1268} y={428} width={124} height={34} rx={17} className="tone0 fill" />
      </g>
      <Window x={20} y={430} w={104} h={260} i={7}><Code x={40} y={500} rows={[[0, 60], [0, 40], [0, 64], [0, 34], [0, 52]]} from={9} /></Window>
    </>
  );
}

function Services() {
  return (
    <>
      {[0, 1, 2, 3, 4, 5, 6].map((n) => (
        <g key={n} className="pop" style={order(n * 2)}>
          <rect x={1322} y={60 + n * 92} width={104} height={74} rx={10} className="pane" />
          <path d={`M1376 ${85 + n * 92}h32M1376 ${97 + n * 92}h32M1376 ${109 + n * 92}h32`} />
          <circle cx={1344} cy={97 + n * 92} r={6} className="solid caret" style={order(n)} />
        </g>
      ))}
      <Line d="M770 97H930M1070 97H1322" i={3} className="bold" />
      <g className="pop" style={order(4)}>
        <rect x={650} y={57} width={120} height={80} rx={12} className="pane" />
        <text x={710} y={104} textAnchor="middle">API</text>
      </g>
      <g className="pop" style={order(7)}>
        <path d="M930 60c0-32 140-32 140 0v78c0 32-140 32-140 0z" className="pane" />
        <path d="M930 60c0 32 140 32 140 0M930 99c0 32 140 32 140 0" />
      </g>
      <circle cx={770} cy={97} r={7} className="solid packet" />
    </>
  );
}

function Blog() {
  return (
    <g transform="translate(56 0)">
      <g className="pop"><path d="M1060 70H1310L1380 140V740H1060z" className="pane" /><path d="M1310 70V140H1380" /></g>
      <Code x={1096} y={180} gap={34} from={2} rows={[[0, 170], [0, 240], [0, 220], [0, 250], [0, 120], [0], [0, 140], [0, 240], [0, 250], [0, 200], [0, 230], [0, 90]]} />
      <rect x={1200} y={549} width={4} height={24} className="caret solid" />
    </g>
  );
}

function Contact() {
  return (
    <>
      <Line d="M40 700C300 420 420 760 640 520S1040 60 1330 130" className="bold" />
      <g className="fly">
        <rect x={-38} y={-26} width={76} height={52} rx={8} className="pane bold" />
        <path d="M-38 -18L0 10 38 -18" className="bold" />
      </g>
      <g className="pop" style={order(6)}><circle cx={1350} cy={130} r={44} className="pane" /><path d="M1332 130l13 13 24-26" className="bold" /></g>
    </>
  );
}

const scenes = { home: Home, about: About, experience: Experience, skills: Skills, projects: Projects, services: Services, blog: Blog, contact: Contact };

/** The page background. It changes with the section being read. */
export default function Backdrop() {
  const [active, setActive] = useState<string>("home");
  const [narrow, setNarrow] = useState(false);
  const [drawn, setDrawn] = useState(0);

  // The page's text comes first. Once it is up, add the drawings one at a time while the browser is idle.
  useEffect(() => {
    if (drawn > SECTIONS.length) return;
    const add = () => setDrawn((n) => n + 1);
    if (!("requestIdleCallback" in window)) {
      const t = setTimeout(add, 150);
      return () => clearTimeout(t);
    }
    const t = requestIdleCallback(add, { timeout: 1500 });
    return () => cancelIdleCallback(t);
  }, [drawn]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setActive(currentSection());
      setNarrow(window.innerWidth < 800);
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    request();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return (
    <div className="backdrop" aria-hidden="true">
      {SECTIONS.map(([id], i) => {
        const Drawing = scenes[id];
        return (
          <div key={id} className={`scene scene-${id}${id === active && i < drawn - 1 ? "" : " wait"}`}>
            {/* On phones, zoom in to the right half of the frame if the whole drawing is there. */}
            <svg viewBox={narrow && id !== "skills" && id !== "contact" ? "640 0 800 800" : "0 0 1440 800"} preserveAspectRatio="xMaxYMid meet">{i < drawn && <Drawing />}</svg>
          </div>
        );
      })}
    </div>
  );
}
