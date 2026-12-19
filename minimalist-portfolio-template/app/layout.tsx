import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
	variable: '--font-jakarta',
	subsets: ['latin'],
	weight: ['400', '500', '600', '700'],
});

const inter = Inter({
	variable: '--font-inter',
	subsets: ['latin'],
	weight: ['400', '500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
	variable: '--font-jetbrains-mono',
	subsets: ['latin'],
	weight: ['400', '500', '600'],
});

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') {
      document.documentElement.setAttribute('data-theme', stored);
    }
  } catch (e) {}
})();
`;

export const metadata: Metadata = {
	title: 'Rishabh Patel - AI & IT Professional',
	description:
		'AI & IT professional with an MSc in Artificial Intelligence and Robotics, experienced in both healthcare technology and software engineering. Passionate developer creating simple and effective solutions.',
	keywords: [
		'Software Developer',
		'Web Developer',
		'AI Data Engineer',
		'Machine Learning',
		'Enterprise IT',
		'Python',
		'TypeScript',
		'React',
		'Next.js',
		'TensorFlow',
		'Rishabh Patel',
	],
	authors: [{ name: 'Rishabh Patel' }],
	creator: 'Rishabh Patel',
	openGraph: {
		title: 'Rishabh Patel - AI & IT Professional',
		description:
			'Portfolio of Rishabh Patel, showcasing experience in applied Machine Learning, managing enterprise systems, and infrastructure reliability.',
		url: 'https://rish.click',
		siteName: 'Rishabh Patel Portfolio',
		images: [
			{
				url: '/portrait.jpg',
				width: 1200,
				height: 630,
				alt: 'Rishabh Patel - AI & IT Professional',
			},
		],
		locale: 'en_US',
		type: 'website',
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Rishabh Patel - AI & IT Professional',
		description:
			'Portfolio of Rishabh Patel, showcasing experience in applied Machine Learning, managing enterprise systems, and infrastructure reliability.',
		images: ['/portrait.jpeg'],
		creator: '@rishabhpatel9',
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-video-preview': -1,
			'max-image-preview': 'large',
			'max-snippet': -1,
		},
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
			</head>
			<body className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-bg text-fg`}>
				{children}
			</body>
		</html>
	);
}
