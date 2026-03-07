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

type LogoBounceProps = {
    lang: "ja" | "en";
};

export const LogoBounce: React.FC<LogoBounceProps> = ({ lang }) => {
    const frame = useCurrentFrame();
    const { fps, height } = useVideoConfig();

    const logoFile = lang === "ja" ? "images/logo_ja.png" : "images/logo_en.png";

    // Spring animation for entrance (S:250, D:15, M:1 - high stiffness, bouncy)
    const springVal = spring({
        frame,
        fps,
        config: { stiffness: 250, damping: 15, mass: 1 },
    });

    // Y position: starts from below screen, lands at target
    const targetY = height * 0.12; // 12% from top
    const startY = height * 0.6; // starts from below
    const y = interpolate(springVal, [0, 1], [startY, targetY]);

    // Scale with overshoot for bounce feel
    const scale = interpolate(springVal, [0, 1], [0.3, 1]);

    // Squash & Stretch effect on landing
    // When spring overshoots (value > 1), add vertical stretch proportional to overshoot
    const overshoot = Math.max(0, springVal - 1);
    const squashStretch = 1 + overshoot * 0.8; // subtle stretch when overshooting

    const scaleX = scale * (1 / squashStretch);
    const scaleY = scale * squashStretch;

    return (
        <AbsoluteFill
            style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "center",
            }}
        >
            <Img
                src={staticFile(logoFile)}
                style={{
                    width: "80%",
                    maxWidth: 800,
                    objectFit: "contain",
                    transform: `translateY(${y}px) scaleX(${scaleX}) scaleY(${scaleY})`,
                    filter: "drop-shadow(0 8px 24px rgba(0, 0, 0, 0.3))",
                }}
            />
        </AbsoluteFill>
    );
};
