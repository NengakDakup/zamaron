/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "on-primary": "#00363a",
                "primary-fixed-dim": "#00dbe9",
                "secondary-container": "#b600f8",
                "inverse-surface": "#e1e2eb",
                "on-tertiary": "#66002c",
                "on-tertiary-fixed-variant": "#8f0041",
                "tertiary-container": "#ffccd6",
                "inverse-primary": "#006970",
                "on-secondary-container": "#fff6fc",
                "on-tertiary-container": "#bb0058",
                "surface-bright": "#363940",
                "surface-container-high": "#272a31",
                "surface-container-highest": "#32353c",
                "on-surface": "#e1e2eb",
                "surface-variant": "#32353c",
                "secondary-fixed": "#f8d8ff",
                "primary-container": "#00f0ff",
                "tertiary-fixed-dim": "#ffb1c3",
                "tertiary": "#fff3f4",
                "surface-container": "#1d2026",
                "surface": "#10131a",
                "primary": "#dbfcff",
                "on-secondary": "#520072",
                "on-primary-container": "#006970",
                "surface-dim": "#10131a",
                "surface-tint": "#00dbe9",
                "surface-container-lowest": "#0b0e14",
                "error": "#ffb4ab",
                "background": "#10131a",
                "on-primary-fixed": "#002022",
                "on-error-container": "#ffdad6",
                "on-tertiary-fixed": "#3f0019",
                "inverse-on-surface": "#2e3037",
                "on-surface-variant": "#b9cacb",
                "on-secondary-fixed-variant": "#74009f",
                "on-error": "#690005",
                "secondary": "#ebb2ff",
                "surface-container-low": "#191c22",
                "error-container": "#93000a",
                "tertiary-fixed": "#ffd9e0",
                "secondary-fixed-dim": "#ebb2ff",
                "on-secondary-fixed": "#320047",
                "on-primary-fixed-variant": "#004f54",
                "primary-fixed": "#7df4ff",
                "outline": "#849495",
                "outline-variant": "#3b494b",
                "on-background": "#e1e2eb"
            },
            borderRadius: {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
            },
            spacing: {
                "container-max": "1280px",
                "margin-mobile": "16px",
                "base": "8px",
                "margin-desktop": "48px",
                "gutter": "24px"
            },
            fontFamily: {
                "headline-md": ["Sora"],
                "headline-xl-mobile": ["Sora"],
                "body-lg": ["Geist"],
                "headline-lg": ["Sora"],
                "body-md": ["Geist"],
                "headline-xl": ["Sora"],
                "label-mono": ["JetBrains Mono"]
            },
            fontSize: {
                "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
                "headline-xl-mobile": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "700" }],
                "body-lg": ["18px", { "lineHeight": "28px", "fontWeight": "400" }],
                "headline-lg": ["32px", { "lineHeight": "40px", "fontWeight": "600" }],
                "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                "headline-xl": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                "label-mono": ["14px", { "lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "500" }]
            },
            keyframes: {
                scan: {
                    '0%': { top: '0%' },
                    '100%': { top: '100%' },
                },
                'pulse-ring': {
                    '0%, 100%': { transform: 'scale(0.8)', opacity: '0.5' },
                    '50%': { transform: 'scale(1.1)', opacity: '1' },
                }
            }
        },
    },
    plugins: [],
}