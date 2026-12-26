import Image from 'next/image';
import portraitImg from '../../public/portrait.webp';
import SkillsSection from './SkillsSection';

const ProfileSection = () => {
	return (
		<div className="w-full py-8 md:py-0 px-6 pt-16 sm:pt-0">
			<div className="space-y-8 text-center">
				<div className="relative w-28 md:w-40 h-28 md:h-40 mx-auto">
					<div className="relative w-full h-full rounded-full overflow-hidden ring-1 ring-border">
						<Image src={portraitImg} alt="Profile" fill className="object-cover" priority />
					</div>
				</div>

				<div className="space-y-3">
					<h1 className="text-2xl md:text-3xl font-bold tracking-tight text-fg">Rishabh Patel</h1>
					<h2 className="text-lg md:text-xl font-medium text-fg-muted">AI &amp; IT Professional</h2>
					<div className="h-px w-16 bg-border mx-auto my-4" />
					<p className="text-sm md:text-base text-fg-muted max-w-xs mx-auto leading-relaxed">
						Experienced in applied Machine Learning, managing enterprise systems, and infrastructure reliability.
					</p>
				</div>

				<div className="space-y-3">
					<p className="font-mono text-[11px] font-medium uppercase tracking-widest text-fg-muted flex items-center justify-center gap-2">
						<span
							className="inline-block w-2 h-2 rounded-full animate-pulse"
							style={{ backgroundColor: 'var(--status-dot)' }}
						/>
						Available for IT Solutions
					</p>
					<div className="flex justify-center">
						<a
							href="https://rish.click/services"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center px-5 py-2 text-sm font-medium text-fg bg-bg border border-border rounded-full hover:bg-surface-hover hover:border-fg/30 focus:z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-highlight transition-colors duration-200"
						>
							<svg className="w-4 h-4 mr-2 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
							</svg>
							View Services
						</a>
					</div>
				</div>

				<SkillsSection />

				<div className="space-y-4">
					{/* Contact Info */}
					<div className="flex items-center justify-center space-x-2">
						<svg className="w-4 h-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
							<path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
						</svg>
						<a href="mailto:rishp1@proton.me" className="text-sm text-fg-muted hover:text-accent transition-colors">
							rishp1@proton.me
						</a>
					</div>

					<div className="flex items-center justify-center space-x-2">
						<svg className="w-4 h-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
							<path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
							<path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
						</svg>
						<a
							href="https://www.google.com/maps/place/Vadodara,+Gujarat/@22.3220818,73.0906859,12z/data=!3m1!4b1!4m6!3m5!1s0x395fc8ab91a3ddab:0xac39d3bfe1473fb8!8m2!3d22.3001515!4d73.2105012!16zL20vMDJrZnhr?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
							target="_blank"
							rel="noopener noreferrer"
							className="text-sm text-fg-muted hover:text-accent transition-colors"
						>
							Vadodara, Gujarat, India
						</a>
					</div>

					<div className="pt-2 flex justify-center">
						<a
							href="/resume-download/Rishabh Patel - Resume.pdf"
							download
							className="inline-flex items-center px-5 py-2 text-sm font-medium text-fg bg-bg border border-border rounded-full hover:bg-surface-hover hover:border-fg/30 focus:z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-highlight transition-colors duration-200"
						>
							<svg className="w-4 h-4 mr-2 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
							</svg>
							Download Resume
						</a>
					</div>

					{/* Social Links */}
					<div className="flex items-center justify-center space-x-3 pt-2">
						<a
							href="https://github.com/rishabhpatel9"
							target="_blank"
							rel="noopener noreferrer"
							aria-label="GitHub"
							className="p-2 rounded-full border border-transparent text-fg-muted hover:text-fg hover:border-border hover:bg-surface-hover transition-colors"
						>
							<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
								<path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
							</svg>
						</a>
						<a
							href="https://www.linkedin.com/in/rishp9"
							target="_blank"
							rel="noopener noreferrer"
							aria-label="LinkedIn"
							className="p-2 rounded-full border border-transparent text-fg-muted hover:text-fg hover:border-border hover:bg-surface-hover transition-colors"
						>
							<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
								<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
							</svg>
						</a>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ProfileSection;
