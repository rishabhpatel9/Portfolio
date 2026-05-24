import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'IT Services',
	description:
		'Affordable remote IT support, private cloud & media server setups, custom websites, and AI automation tools from an experienced IT & AI professional.',
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
	return <>{children}</>;
}
