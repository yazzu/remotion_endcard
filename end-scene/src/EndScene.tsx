import React from "react";
import {
    AbsoluteFill,
    Sequence,
    useCurrentFrame,
    interpolate,
} from "remotion";
import { SnowCrystalTransition } from "./SnowCrystalTransition";
import { HalftoneBackground } from "./HalftoneBackground";
import { LogoBounce } from "./LogoBounce";
import { SearchAnimation } from "./SearchAnimation";

export type EndSceneProps = {
    lang: "ja" | "en";
};

export const EndScene: React.FC<EndSceneProps> = ({ lang }) => {
    const frame = useCurrentFrame();

    // Subtle vignette opacity for the final hold (130-150f)
    const holdDim = interpolate(frame, [130, 145], [1, 0.92], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    return (
        <AbsoluteFill style={{ backgroundColor: "#0A192F" }}>
            {/* Layer 1: Snow Crystal Transition (0-25f) */}
            <Sequence from={0} durationInFrames={30} premountFor={0}>
                <SnowCrystalTransition />
            </Sequence>

            {/* Layer 2: Halftone Background (25-150f) */}
            <Sequence from={25} durationInFrames={125} premountFor={10}>
                <AbsoluteFill style={{ opacity: holdDim > 0.99 ? 1 : holdDim }}>
                    <HalftoneBackground />
                </AbsoluteFill>
            </Sequence>

            {/* Layer 3: Logo Bounce (25-150f, animates 25-50f, stays visible) */}
            <Sequence from={25} durationInFrames={125} premountFor={10}>
                <LogoBounce lang={lang} />
            </Sequence>

            {/* Layer 4: Search Animation (35-130f) */}
            <Sequence from={35} durationInFrames={95} premountFor={10}>
                <SearchAnimation lang={lang} />
            </Sequence>
        </AbsoluteFill>
    );
};
