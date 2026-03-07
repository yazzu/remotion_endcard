import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, Img, staticFile } from "remotion";
import React from "react";

export const LogoLayer: React.FC<{ transitionPoint: number }> = ({ transitionPoint }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const progress = spring({
        frame: Math.max(0, frame - transitionPoint),
        fps,
        config: {
            damping: 12,
            stiffness: 150,
            mass: 0.8,
        },
    });

    return (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
            {frame >= transitionPoint && (
                <Img
                    src={staticFile("images/logo.png")}
                    style={{
                        transform: `scale(${progress})`,
                        width: "80%",
                        objectFit: "contain",
                    }}
                />
            )}
        </AbsoluteFill>
    );
};
