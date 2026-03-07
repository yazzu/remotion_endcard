import React from "react";
import {
    AbsoluteFill,
    Img,
    staticFile,
    useCurrentFrame,
    useVideoConfig,
    spring,
    interpolate,
} from "remotion";

// Seeded pseudo-random for deterministic crystal positions
function seededRandom(seed: number): number {
    const x = Math.sin(seed * 9301 + 49297) * 49297;
    return x - Math.floor(x);
}

type CrystalProps = {
    index: number;
    spawnFrame: number;
    size: number;
    startX: number;
    startY: number;
};

const Crystal: React.FC<CrystalProps> = ({
    index,
    spawnFrame,
    size,
    startX,
    startY,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const localFrame = frame - spawnFrame;
    if (localFrame < 0) return null;

    // Spring-driven diagonal motion from top-left to bottom-right
    const progress = spring({
        frame: localFrame,
        fps,
        config: { stiffness: 80, damping: 40, mass: 5 },
        durationInFrames: 20,
    });

    // Each crystal travels diagonally
    const travelX = interpolate(progress, [0, 1], [0, 400]);
    const travelY = interpolate(progress, [0, 1], [0, 700]);

    const x = startX + travelX;
    const y = startY + travelY;

    // Rotation for variety
    const rotation = interpolate(progress, [0, 1], [0, 120 + index * 30]);

    // Scale up as it travels
    const scale = interpolate(progress, [0, 1], [0.5, 1.2]);

    return (
        <Img
            src={staticFile("images/snow_crystal.png")}
            style={{
                position: "absolute",
                width: size,
                height: size,
                left: x,
                top: y,
                transform: `rotate(${rotation}deg) scale(${scale})`,
                opacity: interpolate(localFrame, [0, 3], [0, 1], {
                    extrapolateRight: "clamp",
                }),
            }}
        />
    );
};

export const SnowCrystalTransition: React.FC = () => {
    const frame = useCurrentFrame();
    const { width, height } = useVideoConfig();

    // Generate crystal data deterministically
    const crystals: CrystalProps[] = [];
    const totalCrystals = 40;

    for (let i = 0; i < totalCrystals; i++) {
        const r1 = seededRandom(i * 3 + 1);
        const r2 = seededRandom(i * 3 + 2);
        const r3 = seededRandom(i * 3 + 3);

        // Crystals spawn progressively - density increases over time
        // Early crystals spawn slowly, later ones spawn quickly
        const normalizedIndex = i / totalCrystals;
        const spawnFrame = Math.floor(normalizedIndex * normalizedIndex * 20);

        // Start positions spread from top-left corner area
        const startX = r1 * width * 0.8 - width * 0.3;
        const startY = r2 * height * 0.6 - height * 0.4;

        // Size variation: 80 to 250px
        const size = 80 + r3 * 170;

        crystals.push({ index: i, spawnFrame, size, startX, startY });
    }

    // White fill that covers the screen as the transition completes
    const fillOpacity = interpolate(frame, [10, 25], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    return (
        <AbsoluteFill>
            {/* Crystals layer */}
            {crystals.map((crystal) => (
                <Crystal key={crystal.index} {...crystal} />
            ))}

            {/* Solid white fill that grows to cover everything */}
            <AbsoluteFill
                style={{
                    backgroundColor: "#FAFDFF",
                    opacity: fillOpacity,
                }}
            />
        </AbsoluteFill>
    );
};
