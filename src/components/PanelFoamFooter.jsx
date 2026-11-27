/**
 * Remate estético inferior en cascada de agua y espuma para paneles y tarjetas.
 * Puramente visual (sin texto de relleno ni etiquetas intrusivas).
 */
export function PanelFoamFooter({
    accent = 'cyan',
    baseColor = '#F4F9FB',
}) {
    const primaryFoam = accent === 'magenta' ? '#FF2776' : '#32C3DC'
    const secondaryFoam = accent === 'magenta' ? '#32C3DC' : '#FF2776'

    return (
        <div aria-hidden="true" className="pointer-events-none select-none mt-auto leading-none">
            <svg
                viewBox="0 0 600 44"
                preserveAspectRatio="none"
                className="block h-7 sm:h-8 w-full"
            >
                {/* Oleaje en cascada superior */}
                <path
                    d="M0,14 C105,30 215,4 330,18 C445,32 525,8 600,18 L600,44 L0,44 Z"
                    fill={primaryFoam}
                    fillOpacity="0.16"
                />
                {/* Segunda capa escalonada */}
                <path
                    d="M0,22 C130,8 260,34 390,20 C485,10 545,26 600,20 L600,44 L0,44 Z"
                    fill={secondaryFoam}
                    fillOpacity="0.10"
                />
                {/* Cresta espumosa */}
                <path
                    d="M0,28 C85,18 165,36 260,26 C355,16 445,34 530,24 C562,20 584,26 600,24 L600,44 L0,44 Z"
                    fill="#FFFFFF"
                    fillOpacity="0.82"
                />
                <circle cx="62" cy="25" r="4.5" fill="#FFFFFF" fillOpacity="0.88" />
                <circle cx="72" cy="27" r="3" fill="#FFFFFF" fillOpacity="0.85" />
                <circle cx="255" cy="25" r="5" fill="#FFFFFF" fillOpacity="0.88" />
                <circle cx="268" cy="27" r="3.2" fill="#FFFFFF" fillOpacity="0.82" />
                <circle cx="448" cy="27" r="4.5" fill="#FFFFFF" fillOpacity="0.88" />
                <circle cx="534" cy="24" r="3.8" fill="#FFFFFF" fillOpacity="0.85" />
                {/* Base frontal limpia del remate */}
                <path
                    d="M0,33 C140,42 290,24 440,34 C515,39 560,31 600,34 L600,44 L0,44 Z"
                    fill={baseColor}
                />
            </svg>
        </div>
    )
}
