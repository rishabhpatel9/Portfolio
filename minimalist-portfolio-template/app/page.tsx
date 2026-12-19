import ProfileSection from './components/ProfileSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import CertificatesSection from './components/CertificatesSection';
import ThemeToggle from './components/ThemeToggle';

export default function MinimalistPortfolio() {
	return (
		<main className="relative min-h-screen md:h-screen flex flex-col bg-transparent text-fg pb-16 sm:pb-0">
			<ThemeToggle className="fixed top-4 right-4 z-50" />
			<div className="flex-1 grid grid-cols-1 md:grid-cols-5 h-full">
				{/* Left Column - Profile */}
				<div className="md:col-span-2 bg-surface border-b md:border-b-0 md:border-r border-border md:flex md:items-center">
					<ProfileSection />
				</div>

				{/* Right Column - Projects, Experience, Certificates */}
				<div className="md:col-span-3 flex flex-col bg-transparent md:overflow-y-auto">
					{/* Projects Section */}
					<div>
						<ProjectsSection />
					</div>

					{/* Experience Section */}
					<div>
						<ExperienceSection />
					</div>

					{/* Certificates Section */}
					<div>
						<CertificatesSection />
					</div>
				</div>
			</div>
		</main>
	);
}
