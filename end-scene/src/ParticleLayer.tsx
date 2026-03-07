import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, random } from "remotion";
import { Snowflake } from "./Snowflake";
import React, { useMemo } from "react";

export const ParticleLayer: React.FC = () => {
    const frame = useCurrentFrame();
    const { width, height } = useVideoConfig();

    // Define the 3 waves of snowflakes (3, 6, 9)
    const particles = useMemo(() => {
        const generated = [];

        // Helper to create a snowflake definition
        const createFlake = (id: string, waveDelay: number, xVariance: number, yVariance: number, baseSize: number, customDur?: number, distMult?: number) => {
            const startX = width * 0.2 + xVariance * width;
            const startY = -height * 0.2 + yVariance * height;

            // All snowflakes move diagonally down-right
            const mult = distMult ?? 1.5;
            const dx = width * mult;
            const dy = height * mult;

            const finalSize = baseSize + random(`size-${id}`) * (baseSize * 0.5);
            const durBase = customDur ?? 14;

            return {
                id,
                delay: waveDelay + random(`delay-${id}`) * 1, // Tight stagger for 30f duration
                duration: durBase + random(`dur-${id}`) * (durBase / 3),
                startX,
                startY,
                endX: startX + dx,
                endY: startY + dy,
                size: finalSize,
                trailWidth: finalSize * 0.95,
            };
        };

        // --- Wave 1 (1 snowflake) ---
        generated.push(createFlake('w1-0', 0, 0, 0, 350));

        // --- Wave 2 (2 snowflakes) ---
        generated.push(createFlake('w2-0', 3, -0.6, 0.0, 450));
        generated.push(createFlake('w2-1', 5, 0.4, -0.1, 400));

        // --- Density Spike: screen fully covered by ~30f ---
        generated.push(createFlake('w3-0', 12, -1.0, -0.6, 700, 8, 2.5));
        generated.push(createFlake('w3-1', 13, -0.4, -0.8, 750, 8, 2.5));
        generated.push(createFlake('w3-2', 14, -1.2, -0.5, 850, 8, 3.0));
        generated.push(createFlake('w3-3', 15, -0.2, -0.9, 800, 8, 2.5));
        generated.push(createFlake('w3-4', 16, -1.6, -0.4, 850, 8, 3.5));
        generated.push(createFlake('w3-5', 17, -0.8, -0.7, 900, 8, 3.0));
        generated.push(createFlake('w3-6', 17, -1.4, -0.5, 850, 8, 3.0));
        generated.push(createFlake('w3-7', 18, -0.3, -1.0, 900, 8, 2.5));
        generated.push(createFlake('w3-8', 19, -1.2, -0.6, 1000, 8, 3.0));
        generated.push(createFlake('w3-9', 20, -0.5, -0.5, 1200, 8, 2.5));

        return generated;
    }, [width, height]);

    return (
        <AbsoluteFill>
            {/* 
        We use an SVG to draw the trails using polygons instead of lines.
        This prevents the "round linecap" issue where the trail turns into a giant circle.
      */}
            <svg width={width} height={height} style={{ position: 'absolute', top: 0, left: 0 }}>
                <defs>
                    <filter id="round">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="20" result="blur" />
                        <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="glow" />
                        <feBlend in="SourceGraphic" in2="glow" mode="normal" />
                    </filter>
                </defs>
                <g filter="url(#round)">
                    {particles.map((p) => {
                        const currentX = interpolate(
                            frame - p.delay,
                            [0, p.duration],
                            [p.startX, p.endX],
                            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                        );

                        const currentY = interpolate(
                            frame - p.delay,
                            [0, p.duration],
                            [p.startY, p.endY],
                            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                        );

                        const opacity = frame >= p.delay ? 1 : 0;

                        // Calculate points for the trail polygon (a rotated rectangle)
                        // Vector from start to current
                        const dx = currentX - p.startX;
                        const dy = currentY - p.startY;

                        // Distance
                        const len = Math.sqrt(dx * dx + dy * dy);

                        // Skip rendering invalid polygons if it hasn't moved yet
                        if (len < 1) return null;

                        // Normal vector (perpendicular)
                        const nx = -dy / len;
                        const ny = dx / len;

                        // Half-width of the trail
                        const hw = p.trailWidth / 2;

                        // The 4 corners of the thick line (rectangle)
                        const p1x = p.startX + nx * hw;
                        const p1y = p.startY + ny * hw;

                        const p2x = p.startX - nx * hw;
                        const p2y = p.startY - ny * hw;

                        const p3x = currentX - nx * hw;
                        const p3y = currentY - ny * hw;

                        const p4x = currentX + nx * hw;
                        const p4y = currentY + ny * hw;

                        const points = `${p1x},${p1y} ${p2x},${p2y} ${p3x},${p3y} ${p4x},${p4y}`;

                        return (
                            <polygon
                                key={`trail-${p.id}`}
                                points={points}
                                fill="#FAFDFF"
                                opacity={opacity}
                            />
                        );
                    })}
                </g>
            </svg>

            {/* The actual moving Snowflakes */}
            {particles.map((p) => {
                const currentX = interpolate(
                    frame - p.delay,
                    [0, p.duration],
                    [p.startX, p.endX],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                );

                const currentY = interpolate(
                    frame - p.delay,
                    [0, p.duration],
                    [p.startY, p.endY],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                );

                // Spin the snowflake
                const rotation = interpolate(
                    frame - p.delay,
                    [0, p.duration],
                    [0, 360],
                    { extrapolateLeft: "extend", extrapolateRight: "extend" }
                );

                // Only show when it starts falling
                if (frame < p.delay) return null;

                return (
                    <div
                        key={`flake-${p.id}`}
                        style={{
                            position: "absolute",
                            transform: `translate(${currentX - p.size / 2}px, ${currentY - p.size / 2}px) rotate(${rotation}deg)`,
                            width: p.size,
                            height: p.size,
                        }}
                    >
                        <Snowflake size={p.size} />
                    </div>
                );
            })}
        </AbsoluteFill>
    );
};
