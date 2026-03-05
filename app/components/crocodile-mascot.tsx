import React from "react";
import styles from "./crocodile-mascot.module.css";

interface CrocodileMascotProps {
  size?: number;
  sleeping?: boolean;
  /** Pass mouse position relative to viewport for eye tracking */
  mousePos?: { x: number; y: number };
  className?: string;
}

const PUPIL_MAX_OFFSET = 4;

function calcPupilOffset(
  eyeCx: number,
  eyeCy: number,
  svgRect: DOMRect | null,
  mousePos: { x: number; y: number } | undefined
): { dx: number; dy: number } {
  if (!mousePos || !svgRect) return { dx: 0, dy: 0 };
  // Eye center in viewport coords
  const ex = svgRect.left + (eyeCx / 100) * svgRect.width;
  const ey = svgRect.top + (eyeCy / 100) * svgRect.height;
  const angle = Math.atan2(mousePos.y - ey, mousePos.x - ex);
  const dist = Math.min(
    Math.hypot(mousePos.x - ex, mousePos.y - ey),
    PUPIL_MAX_OFFSET
  );
  return {
    dx: Math.cos(angle) * dist,
    dy: Math.sin(angle) * dist,
  };
}

export function CrocodileMascot({
  size = 80,
  sleeping = false,
  mousePos,
  className,
}: CrocodileMascotProps) {
  const svgRef = React.useRef<SVGSVGElement>(null);
  const [svgRect, setSvgRect] = React.useState<DOMRect | null>(null);

  React.useLayoutEffect(() => {
    if (!svgRef.current) return;
    setSvgRect(svgRef.current.getBoundingClientRect());
  }, [size]);

  React.useEffect(() => {
    if (!svgRef.current) return;
    const observer = new ResizeObserver(() => {
      setSvgRect(svgRef.current!.getBoundingClientRect());
    });
    observer.observe(svgRef.current);
    return () => observer.disconnect();
  }, []);

  // Eye centers in SVG viewBox coords (viewBox="0 0 100 100")
  const leftEye = { cx: 30, cy: 38 };
  const rightEye = { cx: 55, cy: 34 };

  const leftPupil = calcPupilOffset(leftEye.cx, leftEye.cy, svgRect, sleeping ? undefined : mousePos);
  const rightPupil = calcPupilOffset(rightEye.cx, rightEye.cy, svgRect, sleeping ? undefined : mousePos);

  return (
    <div
      className={[styles.wrapper, sleeping ? styles.sleeping : "", className ?? ""].join(" ")}
      style={{ width: size, height: size }}
    >
      {sleeping && (
        <>
          <span className={styles.zzz}>z</span>
          <span className={styles.zzz}>z</span>
          <span className={styles.zzz}>Z</span>
        </>
      )}
      <svg
        ref={svgRef}
        viewBox="0 0 100 100"
        width={size}
        height={size}
        className={styles.svg}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Body */}
        <ellipse cx="50" cy="72" rx="38" ry="22" fill="#4CAF50" />
        {/* Head */}
        <ellipse cx="45" cy="48" rx="30" ry="26" fill="#66BB6A" />
        {/* Snout */}
        <ellipse cx="68" cy="58" rx="18" ry="12" fill="#81C784" />
        {/* Snout stripe */}
        <ellipse cx="68" cy="63" rx="14" ry="5" fill="#A5D6A7" opacity="0.5" />
        {/* Nostrils */}
        <circle cx="62" cy="55" r="2.5" fill="#388E3C" />
        <circle cx="74" cy="54" r="2.5" fill="#388E3C" />
        {/* Left eye white */}
        <circle cx={leftEye.cx} cy={leftEye.cy} r="9" fill="white" />
        {/* Left pupil */}
        <circle
          cx={leftEye.cx + leftPupil.dx}
          cy={leftEye.cy + leftPupil.dy}
          r={sleeping ? 1 : 4.5}
          fill="#1B5E20"
          style={{ transition: sleeping ? "r 0.3s" : "cx 0.05s, cy 0.05s" }}
        />
        {/* Left eye shine */}
        <circle cx={leftEye.cx + leftPupil.dx + 1.5} cy={leftEye.cy + leftPupil.dy - 1.5} r="1.2" fill="white" opacity={sleeping ? 0 : 0.9} />
        {/* Right eye white */}
        <circle cx={rightEye.cx} cy={rightEye.cy} r="9" fill="white" />
        {/* Right pupil */}
        <circle
          cx={rightEye.cx + rightPupil.dx}
          cy={rightEye.cy + rightPupil.dy}
          r={sleeping ? 1 : 4.5}
          fill="#1B5E20"
          style={{ transition: sleeping ? "r 0.3s" : "cx 0.05s, cy 0.05s" }}
        />
        {/* Right eye shine */}
        <circle cx={rightEye.cx + rightPupil.dx + 1.5} cy={rightEye.cy + rightPupil.dy - 1.5} r="1.2" fill="white" opacity={sleeping ? 0 : 0.9} />
        {/* Sleeping eyelids */}
        {sleeping && (
          <>
            <path d={`M${leftEye.cx - 9},${leftEye.cy} a9,9 0 0 1 18,0`} fill="#66BB6A" />
            <path d={`M${rightEye.cx - 9},${rightEye.cy} a9,9 0 0 1 18,0`} fill="#66BB6A" />
          </>
        )}
        {/* Smile */}
        {!sleeping && (
          <path d="M 52 62 Q 62 70 75 62" stroke="#2E7D32" strokeWidth="2" fill="none" strokeLinecap="round" />
        )}
        {/* Teeth */}
        {!sleeping && (
          <>
            <rect x="60" y="63" width="4" height="5" rx="1" fill="white" />
            <rect x="67" y="62" width="4" height="4" rx="1" fill="white" />
          </>
        )}
        {/* Scales on back */}
        <ellipse cx="30" cy="85" rx="6" ry="4" fill="#388E3C" opacity="0.5" />
        <ellipse cx="50" cy="90" rx="7" ry="4" fill="#388E3C" opacity="0.5" />
        <ellipse cx="70" cy="85" rx="6" ry="4" fill="#388E3C" opacity="0.5" />
      </svg>
    </div>
  );
}
