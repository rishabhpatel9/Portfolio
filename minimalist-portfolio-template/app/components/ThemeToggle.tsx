"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

interface ThemeToggleProps {
	className?: string;
}

const getSystemTheme = (): Theme => {
	if (typeof window === "undefined") return "light";
	return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

export default function ThemeToggle({ className = "" }: ThemeToggleProps) {
	const [theme, setTheme] = useState<Theme | null>(null);

	useEffect(() => {
		const root = document.documentElement;
		const attr = root.getAttribute("data-theme");
		if (attr === "light" || attr === "dark") {
			setTheme(attr);
		} else {
			setTheme(getSystemTheme());
		}

		const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
		const handleChange = (e: MediaQueryListEvent) => {
			let stored: string | null = null;
			try {
				stored = localStorage.getItem("theme");
			} catch {
				// ignore storage errors
			}
			if (stored !== "light" && stored !== "dark") {
				setTheme(e.matches ? "dark" : "light");
			}
		};

		mediaQuery.addEventListener("change", handleChange);
		return () => mediaQuery.removeEventListener("change", handleChange);
	}, []);

	const toggleTheme = () => {
		const next: Theme = theme === "dark" ? "light" : "dark";
		setTheme(next);
		document.documentElement.setAttribute("data-theme", next);
		try {
			localStorage.setItem("theme", next);
		} catch {
			// ignore storage errors
		}
	};

	const isDark = theme === "dark";

	return (
		<button
			type="button"
			onClick={toggleTheme}
			aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
			title={isDark ? "Switch to light mode" : "Switch to dark mode"}
			className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-fg hover:bg-surface-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-highlight ${className}`}
		>
			{theme === null ? (
				<span className="h-4 w-4" aria-hidden="true" />
			) : isDark ? (
				<svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
					<circle cx="12" cy="12" r="4" />
					<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
				</svg>
			) : (
				<svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
					<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
				</svg>
			)}
		</button>
	);
}
