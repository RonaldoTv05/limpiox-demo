const CASCADE_VARIANTS = [
    {
        backWave:
            'M0,34 C190,68 380,6 600,32 C820,58 1030,10 1240,36 C1340,48 1395,42 1440,32 L1440,112 L0,112 Z',
        midWave:
            'M0,50 C220,16 440,80 680,44 C920,10 1160,72 1440,38 L1440,112 L0,112 Z',
        foamCrest:
            'M0,62 C110,44 210,76 340,56 C470,36 580,78 720,58 C860,38 980,74 1120,54 C1260,34 1360,64 1440,52 L1440,112 L0,112 Z',
        frontFill:
            'M0,72 C240,98 480,44 740,70 C1000,96 1220,50 1440,68 L1440,112 L0,112 Z',
        foamPuffs: [
            { cx: 95, cy: 58, r: 9 },
            { cx: 120, cy: 61, r: 6 },
            { cx: 315, cy: 56, r: 8 },
            { cx: 342, cy: 59, r: 10 },
            { cx: 560, cy: 55, r: 7 },
            { cx: 705, cy: 57, r: 11 },
            { cx: 734, cy: 60, r: 7 },
            { cx: 955, cy: 53, r: 9 },
            { cx: 1110, cy: 54, r: 10 },
            { cx: 1138, cy: 58, r: 6 },
            { cx: 1335, cy: 54, r: 8 },
        ],
    },
    {
        backWave:
            'M0,42 C260,8 520,72 780,34 C1020,4 1240,56 1440,28 L1440,112 L0,112 Z',
        midWave:
            'M0,54 C240,84 480,22 720,52 C960,82 1200,24 1440,52 L1440,112 L0,112 Z',
        foamCrest:
            'M0,64 C140,80 280,40 430,62 C580,84 720,42 880,62 C1040,82 1220,42 1440,60 L1440,112 L0,112 Z',
        frontFill:
            'M0,74 C280,50 560,96 840,68 C1080,44 1280,82 1440,64 L1440,112 L0,112 Z',
        foamPuffs: [
            { cx: 155, cy: 64, r: 10 },
            { cx: 184, cy: 67, r: 6 },
            { cx: 418, cy: 61, r: 9 },
            { cx: 446, cy: 64, r: 7 },
            { cx: 650, cy: 59, r: 8 },
            { cx: 868, cy: 61, r: 11 },
            { cx: 896, cy: 64, r: 7 },
            { cx: 1095, cy: 58, r: 9 },
            { cx: 1295, cy: 57, r: 8 },
        ],
    },
    {
        backWave:
            'M0,28 C210,62 450,62 690,32 C930,4 1180,54 1440,36 L1440,112 L0,112 Z',
        midWave:
            'M0,46 C260,18 510,74 760,46 C1010,18 1240,68 1440,48 L1440,112 L0,112 Z',
        foamCrest:
            'M0,58 C180,38 350,76 540,56 C730,36 910,78 1100,56 C1260,38 1360,62 1440,54 L1440,112 L0,112 Z',
        frontFill:
            'M0,68 C220,94 490,46 760,72 C1020,96 1250,52 1440,70 L1440,112 L0,112 Z',
        foamPuffs: [
            { cx: 125, cy: 53, r: 9 },
            { cx: 365, cy: 60, r: 8 },
            { cx: 535, cy: 56, r: 10 },
            { cx: 562, cy: 59, r: 6 },
            { cx: 790, cy: 56, r: 9 },
            { cx: 1065, cy: 57, r: 11 },
            { cx: 1095, cy: 59, r: 7 },
            { cx: 1320, cy: 54, r: 9 },
        ],
    },
]

/**
 * Transición curva orgánica de agua y espuma en cascada entre secciones consecutivas.
 */
export function WaveDivider({
    from = '#FFFFFF',
    to = '#F4F9FB',
    variant = 0,
    foamColor = '#32C3DC',
}) {
    const wave = CASCADE_VARIANTS[variant % CASCADE_VARIANTS.length]
    const secondaryAccent = foamColor === '#32C3DC' ? '#FF2776' : '#32C3DC'

    return (
        <div
            aria-hidden="true"
            style={{ backgroundColor: from }}
            className="pointer-events-none select-none overflow-hidden leading-none -my-px"
        >
            <svg
                viewBox="0 0 1440 112"
                preserveAspectRatio="none"
                className="block h-11 sm:h-16 md:h-20 w-full"
            >
                {/* Capa 1: oleaje posterior translúcido */}
                <path d={wave.backWave} fill={foamColor} fillOpacity="0.14" />

                {/* Capa 2: oleaje intermedio en cascada */}
                <path d={wave.midWave} fill={secondaryAccent} fillOpacity="0.09" />

                {/* Capa 3: volumen de espuma espumosa */}
                <path d={wave.foamCrest} fill="#FFFFFF" fillOpacity="0.72" />
                {wave.foamPuffs.map((puff, idx) => (
                    <circle
                        key={idx}
                        cx={puff.cx}
                        cy={puff.cy}
                        r={puff.r}
                        fill="#FFFFFF"
                        fillOpacity="0.78"
                    />
                ))}

                {/* Capa 4: ola frontal sólida hacia la siguiente sección */}
                <path d={wave.frontFill} fill={to} />
            </svg>
        </div>
    )
}
