const fs = require('fs');
const path = require('path');

const configCode = {
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
              "primary-fixed-dim": "#c3c0ff",
              "surface": "#f8f9ff",
              "on-tertiary-fixed-variant": "#653e00",
              "surface-variant": "#d3e4fe",
              "tertiary-fixed-dim": "#ffb95f",
              "on-background": "#0b1c30",
              "on-tertiary-container": "#ffd4a4",
              "secondary": "#006c49",
              "on-error": "#ffffff",
              "on-secondary": "#ffffff",
              "on-tertiary-fixed": "#2a1700",
              "on-tertiary": "#ffffff",
              "surface-tint": "#4d44e3",
              "on-secondary-container": "#00714d",
              "on-error-container": "#93000a",
              "secondary-container": "#6cf8bb",
              "secondary-fixed-dim": "#4edea3",
              "outline-variant": "#c7c4d8",
              "primary-fixed": "#e2dfff",
              "error": "#ba1a1a",
              "on-primary": "#ffffff",
              "surface-container": "#e5eeff",
              "error-container": "#ffdad6",
              "on-secondary-fixed-variant": "#005236",
              "on-surface-variant": "#464555",
              "primary": "#3525cd",
              "inverse-primary": "#c3c0ff",
              "on-secondary-fixed": "#002113",
              "outline": "#777587",
              "background": "#f8f9ff",
              "surface-bright": "#f8f9ff",
              "tertiary": "#684000",
              "on-surface": "#0b1c30",
              "on-primary-fixed": "#0f0069",
              "inverse-on-surface": "#eaf1ff",
              "on-primary-container": "#dad7ff",
              "surface-container-high": "#dce9ff",
              "surface-container-low": "#eff4ff",
              "tertiary-fixed": "#ffddb8",
              "surface-container-highest": "#d3e4fe",
              "primary-container": "#4f46e5",
              "surface-dim": "#cbdbf5",
              "surface-container-lowest": "#ffffff",
              "tertiary-container": "#885500",
              "on-primary-fixed-variant": "#3323cc",
              "inverse-surface": "#213145",
              "secondary-fixed": "#6ffbbe"
      },
      "borderRadius": {
              "DEFAULT": "0.125rem",
              "lg": "0.25rem",
              "xl": "0.5rem",
              "full": "0.75rem"
      },
      "spacing": {
              "container-padding": "24px",
              "sidebar-width": "260px",
              "card-gap": "20px",
              "unit": "4px",
              "gutter": "16px"
      },
      "fontFamily": {
              "body-lg": ["Inter", "sans-serif"],
              "code-sm": ["Geist", "monospace"],
              "headline-lg": ["Inter", "sans-serif"],
              "body-md": ["Inter", "sans-serif"],
              "display-metrics": ["Inter", "sans-serif"],
              "headline-md": ["Inter", "sans-serif"],
              "label-md": ["Inter", "sans-serif"]
      },
      "fontSize": {
              "body-lg": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
              "code-sm": ["12px", {"lineHeight": "16px", "fontWeight": "400"}],
              "headline-lg": ["24px", {"lineHeight": "32px", "letterSpacing": "-0.01em", "fontWeight": "600"}],
              "body-md": ["14px", {"lineHeight": "20px", "fontWeight": "400"}],
              "display-metrics": ["36px", {"lineHeight": "44px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
              "headline-md": ["18px", {"lineHeight": "28px", "fontWeight": "600"}],
              "label-md": ["12px", {"lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "500"}]
      }
    }
  }
};

let themeStr = '@theme inline {\\n';

// Colors
for (const [key, value] of Object.entries(configCode.theme.extend.colors)) {
  themeStr += `  --color-${key}: ${value};\\n`;
}

// Spacing
for (const [key, value] of Object.entries(configCode.theme.extend.spacing)) {
  themeStr += `  --spacing-${key}: ${value};\\n`;
}

// Radius
for (const [key, value] of Object.entries(configCode.theme.extend.borderRadius)) {
  themeStr += `  --radius-${key === 'DEFAULT' ? 'base' : key}: ${value};\\n`;
}

// FontFamily
for (const [key, value] of Object.entries(configCode.theme.extend.fontFamily)) {
  themeStr += `  --font-${key}: ${value.join(', ')};\\n`;
}

// FontSize
for (const [key, value] of Object.entries(configCode.theme.extend.fontSize)) {
  themeStr += `  --text-${key}: ${value[0]};\\n`;
  if (value[1].lineHeight) themeStr += `  --text-${key}--line-height: ${value[1].lineHeight};\\n`;
  if (value[1].fontWeight) themeStr += `  --text-${key}--font-weight: ${value[1].fontWeight};\\n`;
  if (value[1].letterSpacing) themeStr += `  --text-${key}--letter-spacing: ${value[1].letterSpacing};\\n`;
}

themeStr += '}\\n';

let newGlobals = `
@import "tailwindcss";

${themeStr}

@plugin "@tailwindcss/forms";
@plugin "@tailwindcss/container-queries";

@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #ededed;
  }
}

body {
  background: var(--color-surface);
  color: var(--color-on-surface);
  font-family: var(--font-body-md);
}

.material-symbols-outlined { font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24; }

/* Custom scrollbar for data density feel */
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--color-outline-variant); border-radius: 4px; }
::-webkit-scrollbar-thumb:hover { background: var(--color-outline); }

/* Slider styling */
input[type=range] {
    -webkit-appearance: none;
    width: 100%;
    background: transparent;
}
input[type=range]::-webkit-slider-thumb {
    -webkit-appearance: none;
    height: 16px;
    width: 16px;
    border-radius: 50%;
    background: var(--color-primary);
    cursor: pointer;
    margin-top: -6px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.3);
}
input[type=range]::-webkit-slider-runnable-track {
    width: 100%;
    height: 4px;
    cursor: pointer;
    background: var(--color-outline-variant);
    border-radius: 2px;
}
input[type=range]:focus {
    outline: none;
}
`;

fs.writeFileSync(path.join(__dirname, 'ecommerce-app/src/app/globals.css'), newGlobals.trim());
console.log('globals.css updated for Tailwind v4');

// Delete old config
const oldConfig = path.join(__dirname, 'ecommerce-app/tailwind.config.ts');
if (fs.existsSync(oldConfig)) {
  fs.unlinkSync(oldConfig);
}
