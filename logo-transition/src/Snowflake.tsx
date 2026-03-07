import { Img, staticFile } from "remotion";
import React from "react";

export const Snowflake: React.FC<{ size: number }> = ({ size }) => {
    return (
        <Img
            src={staticFile("images/snowflake.png")}
            style={{
                width: size,
                height: size,
                objectFit: "contain",
            }}
        />
    );
};
