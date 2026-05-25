import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
  AbsoluteFill,
} from "remotion";
import { CatSVG } from "./CatSVG";

// One jump cycle in frames
const JUMP_DURATION = 36; // frames per jump (at 30fps = 1.2s)

const Cloud: React.FC<{ x: number; y: number; scale: number; speed: number; frame: number; width: number }> = ({
  x, y, scale, speed, frame, width,
}) => {
  const cloudX = ((x + frame * speed) % (width + 200)) - 100;
  return (
    <g transform={`translate(${cloudX}, ${y}) scale(${scale})`}>
      <ellipse cx="60" cy="20" rx="60" ry="20" fill="white" opacity={0.8} />
      <circle cx="40" cy="10" r="22" fill="white" opacity={0.8} />
      <circle cx="70" cy="6" r="18" fill="white" opacity={0.8} />
    </g>
  );
};

const Star: React.FC<{ x: number; y: number; progress: number; delay: number }> = ({
  x, y, progress, delay,
}) => {
  const p = Math.max(0, progress - delay);
  const opacity = interpolate(p, [0, 0.15, 0.5, 0.8], [0, 1, 1, 0], {
    extrapolateRight: "clamp",
  });
  const scale = interpolate(p, [0, 0.15, 0.5], [0.3, 1.4, 1], {
    extrapolateRight: "clamp",
  });
  return (
    <text
      x={x}
      y={y}
      fontSize={28}
      textAnchor="middle"
      opacity={opacity}
      transform={`scale(${scale})`}
      style={{ transformOrigin: `${x}px ${y}px`, transformBox: "fill-box" }}
    >
      ✨
    </text>
  );
};

export const CatJump: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  // Loop position within the jump cycle
  const cycleFrame = frame % JUMP_DURATION;
  const t = cycleFrame / JUMP_DURATION; // 0 → 1

  const groundY = height - 120;
  const catBaseY = groundY - 55;

  // Jump arc: up with ease-out, down with ease-in, small bounce at end
  const jumpY = interpolate(
    t,
    [0, 0.25, 0.45, 0.72, 0.85, 0.92, 1],
    [0, -200, -220, -200, -18, -28, 0],
    {
      easing: Easing.bezier(0.4, 0, 0.2, 1),
      extrapolateRight: "clamp",
    }
  );

  // Rotation: lean back going up, forward falling, settle
  const rotation = interpolate(
    t,
    [0, 0.2, 0.45, 0.7, 0.85, 1],
    [0, -12, 0, 14, 6, 0],
    { extrapolateRight: "clamp" }
  );

  // Squash & stretch: stretch on ascent/descent, squash on landing
  const scaleY = interpolate(
    t,
    [0, 0.1, 0.45, 0.8, 0.88, 0.94, 1],
    [1, 1.18, 1, 1.18, 0.68, 1.08, 1],
    { extrapolateRight: "clamp" }
  );
  const scaleX = interpolate(
    t,
    [0, 0.1, 0.45, 0.8, 0.88, 0.94, 1],
    [1, 0.88, 1, 0.88, 1.35, 0.95, 1],
    { extrapolateRight: "clamp" }
  );

  // Shadow size and opacity
  const shadowScale = interpolate(t, [0, 0.45, 0.85, 1], [1, 0.25, 1.1, 1], {
    extrapolateRight: "clamp",
  });
  const shadowOpacity = interpolate(t, [0, 0.45, 0.85, 1], [0.3, 0.05, 0.35, 0.3], {
    extrapolateRight: "clamp",
  });

  // Stars appear at peak (t ≈ 0.45)
  const starProgress = interpolate(t, [0.3, 0.7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Blink cycle every 2 seconds
  const blinkFrame = frame % (fps * 2);
  const blinkProgress = blinkFrame < 6
    ? interpolate(blinkFrame, [0, 3, 6], [0, 1, 0])
    : 0;

  const catX = width / 2;
  const catY = catBaseY + jumpY;

  return (
    <AbsoluteFill>
      {/* Sky background */}
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffe0b2" />
            <stop offset="50%" stopColor="#fff9f0" />
            <stop offset="100%" stopColor="#e8f5e9" />
          </linearGradient>
          <linearGradient id="groundGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7fb87f" />
            <stop offset="20%" stopColor="#a8d8a8" />
            <stop offset="100%" stopColor="#a8d8a8" />
          </linearGradient>
        </defs>

        {/* Background */}
        <rect width={width} height={height} fill="url(#skyGrad)" />

        {/* Clouds */}
        <Cloud x={-100} y={60}  scale={1.2} speed={0.4} frame={frame} width={width} />
        <Cloud x={300}  y={110} scale={0.8} speed={0.25} frame={frame} width={width} />
        <Cloud x={600}  y={50}  scale={1.0} speed={0.35} frame={frame} width={width} />

        {/* Ground */}
        <rect x={0} y={groundY} width={width} height={height - groundY} fill="url(#groundGrad)" rx={20} />

        {/* Flowers */}
        {[60, 130, 200, width - 80, width - 150, width - 220].map((fx, i) => {
          const sway = Math.sin(frame * 0.06 + i) * 6;
          return (
            <text
              key={i}
              x={fx}
              y={groundY + 30}
              fontSize={28}
              textAnchor="middle"
              transform={`rotate(${sway}, ${fx}, ${groundY + 30})`}
            >
              {["🌸", "🌼", "🌷", "🌻", "🌸", "🌼"][i]}
            </text>
          );
        })}

        {/* Cat shadow */}
        <ellipse
          cx={catX}
          cy={groundY + 10}
          rx={55 * shadowScale}
          ry={12 * shadowScale}
          fill={`rgba(0,0,0,${shadowOpacity})`}
        />

        {/* Stars at jump peak */}
        <Star x={catX - 70} y={catY - 20} progress={starProgress} delay={0} />
        <Star x={catX + 70} y={catY - 20} progress={starProgress} delay={0.05} />
        <Star x={catX}     y={catY - 60} progress={starProgress} delay={0.1} />

        {/* Cat */}
        <g
          transform={`
            translate(${catX}, ${catY})
            rotate(${rotation})
            scale(${scaleX}, ${scaleY})
            translate(-55, -55)
          `}
        >
          <CatSVG blinkProgress={blinkProgress} />
        </g>

        {/* Title */}
        <text
          x={width / 2}
          y={50}
          textAnchor="middle"
          fontSize={36}
          fontWeight="bold"
          fontFamily="Georgia, serif"
          fill="#e07b39"
        >
          🐾 Jumping Kitty
        </text>
      </svg>
    </AbsoluteFill>
  );
};
