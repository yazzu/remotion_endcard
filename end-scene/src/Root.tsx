import { Composition } from "remotion";
import { EndScene, EndSceneProps } from "./EndScene";
import { loadFont } from "@remotion/google-fonts/ZenKakuGothicNew";

loadFont("normal", {
    weights: ["400", "700"],
    ignoreTooManyRequestsWarning: true,
});

export const RemotionRoot: React.FC = () => {
    return (
        <>
            <Composition
                id="EndScene"
                component={EndScene}
                durationInFrames={150}
                fps={30}
                width={1080}
                height={1920}
                defaultProps={
                    {
                        lang: "ja",
                    } satisfies EndSceneProps
                }
            />
            <Composition
                id="EndSceneEN"
                component={EndScene}
                durationInFrames={150}
                fps={30}
                width={1080}
                height={1920}
                defaultProps={
                    {
                        lang: "en",
                    } satisfies EndSceneProps
                }
            />
        </>
    );
};
