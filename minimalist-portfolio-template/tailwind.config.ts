import type { Config } from "tailwindcss";

export default {
	darkMode: ["selector", '[data-theme="dark"]'],
	content: [
		"./pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./components/**/*.{js,ts,jsx,tsx,mdx}",
		"./app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			colors: {
				bg: "var(--bg)",
				surface: "var(--surface)",
				"surface-hover": "var(--surface-hover)",
				fg: "var(--fg)",
				"fg-muted": "var(--fg-muted)",
				border: "var(--border)",
				accent: "var(--accent)",
				"accent-soft": "var(--accent-soft)",
				highlight: "var(--highlight)",
				"highlight-hover": "var(--highlight-hover)",
				"highlight-fg": "var(--highlight-fg)",
				"ink-btn": "var(--ink-btn-bg)",
				"ink-btn-hover": "var(--ink-btn-hover)",
				"ink-btn-fg": "var(--ink-btn-fg)",
				background: "var(--bg)",
				foreground: "var(--fg)",
			},
			fontFamily: {
				sans: ["var(--font-inter)", "system-ui", "sans-serif"],
				heading: ["var(--font-jakarta)", "var(--font-inter)", "system-ui", "sans-serif"],
				mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
			},
		},
	},
	plugins: [],
} satisfies Config;
