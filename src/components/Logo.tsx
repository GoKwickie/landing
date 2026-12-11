import React from "react";
import mark from "../assets/logo-mark.png";
import wordmark from "../assets/logo-wordmark.png";

/** Logo mark plus wordmark. `inverted` whitens only the wordmark, for dark backgrounds. */
const Logo: React.FC<{ inverted?: boolean }> = ({ inverted = false }) => (
    <span className="flex items-center gap-1.5 md:gap-2">
        <img
            src={mark}
            alt=""
            width={265}
            height={240}
            className="block h-10 w-auto shrink-0 md:h-12"
        />
        <img
            src={wordmark}
            alt="goKwickie"
            width={155}
            height={32}
            className={`block h-6 w-auto md:h-7 ${inverted ? "brightness-0 invert" : ""}`}
        />
    </span>
);

export default Logo;
