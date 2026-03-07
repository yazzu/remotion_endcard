import React from "react";
import {
    AbsoluteFill,
    useCurrentFrame,
    useVideoConfig,
    spring,
    interpolate,
} from "remotion";

type SearchAnimationProps = {
    lang: "ja" | "en";
};

export const SearchAnimation: React.FC<SearchAnimationProps> = ({ lang }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const searchText = lang === "ja" ? "氷室うつろ" : "Himuro Utsuro";
    const buttonText = lang === "ja" ? "検索" : "SEARCH";

    // --- Phase 1: Search box appearance (frost-fade, frame 0-15 local) ---
    const boxSpring = spring({
        frame,
        fps,
        config: { stiffness: 120, damping: 20, mass: 1 },
    });

    const boxScale = interpolate(boxSpring, [0, 1], [0.6, 1]);
    const boxOpacity = interpolate(boxSpring, [0, 1], [0, 1]);

    // --- Phase 2: Typewriter text (starts at local frame 10, ~4 frames per char) ---
    const typeStartFrame = 10;
    const charsPerFrame = 1 / 4; // 1 character every 4 frames
    const typeFrame = Math.max(0, frame - typeStartFrame);
    const visibleChars = Math.min(
        searchText.length,
        Math.floor(typeFrame * charsPerFrame)
    );
    const displayText = searchText.slice(0, visibleChars);
    const showCursor = frame >= typeStartFrame && frame < 85;
    const cursorBlink = Math.floor(frame / 4) % 2 === 0;

    // --- Phase 3: Cursor moves to button (frame 70-80 local) ---
    const cursorMoveProgress = interpolate(frame, [70, 80], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // --- Phase 4: Button click recoil (frame 80-95 local) ---
    const clickFrame = Math.max(0, frame - 80);
    const clickSpring = spring({
        frame: clickFrame,
        fps,
        config: { stiffness: 400, damping: 30, mass: 0.5 },
    });

    // The button recoil: scale shrinks then bounces back
    const isClicked = frame >= 80;
    const buttonRecoilScale = isClicked
        ? interpolate(clickSpring, [0, 0.3, 1], [1, 0.85, 1], {
            extrapolateRight: "clamp",
        })
        : 1;

    // Whole search bar recoil on click
    const barRecoilScale = isClicked
        ? interpolate(clickSpring, [0, 0.2, 1], [1, 0.96, 1], {
            extrapolateRight: "clamp",
        })
        : 1;

    // Button highlight on hover/click
    const buttonHighlight = interpolate(frame, [70, 78, 80, 82], [0, 1, 1, 0.6], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    return (
        <AbsoluteFill
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            {/* Search bar container */}
            <div
                style={{
                    transform: `scale(${boxScale * barRecoilScale})`,
                    opacity: boxOpacity,
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "stretch",
                    width: "85%",
                    maxWidth: 900,
                    height: 160,
                    borderRadius: 16,
                    overflow: "hidden",
                    boxShadow: "0 4px 32px rgba(178, 235, 242, 0.3)",
                    border: "2px solid #B2EBF2",
                }}
            >
                {/* Text input area */}
                <div
                    style={{
                        flex: 1,
                        display: "flex",
                        alignItems: "center",
                        paddingLeft: 48,
                        paddingRight: 32,
                        backgroundColor: "rgba(255, 255, 255, 0.95)",
                        fontFamily:
                            lang === "ja"
                                ? '"Zen Kaku Gothic New", "Noto Sans JP", "Hiragino Sans", sans-serif'
                                : '"Inter", "Helvetica Neue", sans-serif',
                        fontSize: 56,
                        color: "#0A192F",
                        letterSpacing: lang === "ja" ? 2 : 1,
                        position: "relative",
                    }}
                >
                    <span>{displayText}</span>
                    {showCursor && (
                        <span
                            style={{
                                display: "inline-block",
                                width: 4,
                                height: 64,
                                backgroundColor: cursorBlink ? "#0A192F" : "transparent",
                                marginLeft: 2,
                                verticalAlign: "middle",
                            }}
                        />
                    )}
                </div>

                {/* Search button */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: lang === "ja" ? 240 : 320,
                        backgroundColor: interpolateColor(buttonHighlight),
                        transform: `scale(${buttonRecoilScale})`,
                        fontFamily:
                            lang === "ja"
                                ? '"Zen Kaku Gothic New", "Noto Sans JP", "Hiragino Sans", sans-serif'
                                : '"Inter", "Helvetica Neue", sans-serif',
                        fontSize: 44,
                        fontWeight: 700,
                        color: "white",
                        letterSpacing: lang === "en" ? 3 : 1,
                        cursor: "pointer",
                        transition: "none",
                    }}
                >
                    {buttonText}
                </div>
            </div>

            {/* Animated cursor pointer */}
            {cursorMoveProgress > 0 && cursorMoveProgress <= 1 && (
                <div
                    style={{
                        position: "absolute",
                        left: `${interpolate(cursorMoveProgress, [0, 1], [50, 78])}%`,
                        top: `${interpolate(cursorMoveProgress, [0, 1], [58, 51])}%`,
                        transform: "translate(-10%, -10%)", /* Adjust transform slightly for arrow pointing */
                        filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.4))",
                    }}
                >
                    <svg
                        width="48"
                        height="48"
                        viewBox="0 0 24 24"
                        fill="white"
                        stroke="#0A192F"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                    >
                        <path d="M6 3 L6 20 L10 16 L14 23 L17 22 L13 15 L19 15 Z" />
                    </svg>
                </div>
            )}
        </AbsoluteFill>
    );
};

// Helper: interpolate button background color based on highlight progress
function interpolateColor(progress: number): string {
    // From accent blue to brighter highlight
    const r = Math.round(interpolate(progress, [0, 1], [80, 100]));
    const g = Math.round(interpolate(progress, [0, 1], [180, 210]));
    const b = Math.round(interpolate(progress, [0, 1], [200, 240]));
    return `rgb(${r}, ${g}, ${b})`;
}
