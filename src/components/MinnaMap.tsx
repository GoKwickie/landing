import React from "react";

/**
 * Simplified map of the Minna area of Niger State, as an app screen.
 * Town positions are projected from approximate real coordinates, centred on
 * Minna (9.614 N, 6.557 E); roads and the river are schematic.
 */
const MINNA = { lat: 9.614, lon: 6.557 };
const project = (lat: number, lon: number): [number, number] => [
    270 + (lon - MINNA.lon) * 357,
    180 - (lat - MINNA.lat) * 362,
];

const at = {
    Minna: project(MINNA.lat, MINNA.lon),
    Zungeru: project(9.808, 6.155),
    Kuta: project(9.87, 6.71),
    Paiko: project(9.434, 6.634),
    Bida: project(9.083, 6.01),
    Suleja: project(9.18, 7.179),
    Lapai: project(9.05, 6.57),
    Tegina: project(10.07, 6.19),
    SarkinPawa: project(10.02, 7.11),
    Abuja: project(9.07, 7.4),
};

type Place = keyof typeof at;

const roads: Place[][] = [
    ["Tegina", "Zungeru", "Minna", "Paiko", "Suleja", "Abuja"],
    ["SarkinPawa", "Kuta", "Minna", "Bida", "Lapai", "Suleja"],
    ["Paiko", "Lapai"],
];

const labels: { place: Place; dx: number; dy: number; anchor: "start" | "middle" | "end" }[] = [
    { place: "Zungeru", dx: -13, dy: -8, anchor: "end" },
    { place: "Kuta", dx: 13, dy: 9, anchor: "start" },
    { place: "Paiko", dx: 14, dy: 14, anchor: "start" },
    { place: "Bida", dx: 0, dy: -14, anchor: "middle" },
    { place: "Suleja", dx: 30, dy: -14, anchor: "end" },
    { place: "Lapai", dx: 13, dy: -24, anchor: "start" },
];

const halo = {
    paintOrder: "stroke" as const,
    stroke: "#F3F0E3",
    strokeWidth: 6,
    strokeLinejoin: "round" as const,
};

const MinnaMap: React.FC<{ className?: string }> = ({ className = "" }) => (
    <svg
        viewBox="0 0 540 432"
        preserveAspectRatio="xMidYMin slice"
        role="img"
        aria-label="goKwickie map centred on Minna, with Bida, Suleja, Paiko, Zungeru, Kuta and Lapai nearby"
        className={`font-sans ${className}`}
    >
        <rect width="540" height="432" fill="#F3F0E3" />
        <path d="M-10 240Q60 190 110 250T90 350Q30 380-10 330Z" fill="#DCE9CF" />
        <path d="M390 130Q470 90 560 150V260Q450 290 400 220Z" fill="#DCE9CF" />

        {/* Kaduna River, running from Shiroro past Zungeru */}
        <path
            d="M560 20Q450 5 370 50Q300 25 220 75T115 112Q45 170 60 260T10 440"
            fill="none"
            stroke="#A9D6E2"
            strokeWidth="12"
        />

        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {[
                { stroke: "#E0A052", strokeWidth: 8 },
                { stroke: "#FFD98A", strokeWidth: 4.5 },
            ].map((style) =>
                roads.map((road, i) => (
                    <polyline
                        key={`${style.stroke}-${i}`}
                        points={road.map((p) => at[p].join(",")).join(" ")}
                        {...style}
                    />
                )),
            )}
        </g>

        {/* Service zone around Minna */}
        <circle
            cx={at.Minna[0]}
            cy={at.Minna[1]}
            r="112"
            fill="#38CB4E"
            fillOpacity="0.14"
            stroke="#38CB4E"
            strokeWidth="9"
            strokeOpacity="0.85"
        />

        {labels.map(({ place, dx, dy, anchor }) => {
            const [x, y] = at[place];
            return (
                <g key={place}>
                    <circle cx={x} cy={y} r="6" fill="#fff" stroke="#0F1A12" strokeWidth="3" />
                    <text
                        x={x + dx}
                        y={y + dy}
                        textAnchor={anchor}
                        fontSize="27"
                        fontWeight="600"
                        fill="#2E3A31"
                        {...halo}
                    >
                        {place}
                    </text>
                </g>
            );
        })}

        {/* Minna: the pin everything centres on */}
        <text
            x={at.Minna[0] - 24}
            y={at.Minna[1] - 12}
            textAnchor="end"
            fontSize="38"
            fontWeight="700"
            fill="#0F1A12"
            {...halo}
        >
            Minna
        </text>
        <g transform={`translate(${at.Minna[0]} ${at.Minna[1]})`}>
            <path
                d="M0 0C-9-15-21-23-21-39a21 21 0 1 1 42 0C21-23 9-15 0 0Z"
                fill="#23873B"
                stroke="#fff"
                strokeWidth="3"
            />
            <circle cy="-39" r="8" fill="#fff" />
        </g>
    </svg>
);

export default MinnaMap;
