const SkillsSection = () => {
	const skills = [
		{
			category: 'Languages & Web Tech',
			items: [
				'Python',
				'C/C++',
				'SQL',
				'T-SQL',
				'HTML/CSS',
				'JavaScript',
				'FastAPI',
				'Streamlit',
				'Gradio',
				'Pydantic',
				'WordPress',
				'cPanel',
				'SEO'
			],
			icon: (
				<svg className="w-4 h-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
					<path d="m18 16 4-4-4-4M6 8l-4 4 4 4" />
				</svg>
			),
		},
		{
			category: 'AI, Data & Concepts',
			items: [
				'TensorFlow',
				'PyTorch',
				'Scikit-learn',
				'NumPy',
				'Pandas',
				'Matplotlib',
				'Seaborn',
				'OpenCV',
				'AIF360',
				'Joblib',
				'GenAI Orchestration',
				'LangGraph',
				'LangChain',
				'LangSmith',
				'Multi-model Fusion',
				'Transfer Learning',
				'Prompt Engineering',
				'Data Wrangling'
			],
			icon: (
				<svg className="w-4 h-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
					<path d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" />
				</svg>
			),
		},
		{
			category: 'Tools, DevOps & APIs',
			items: [
				'Docker',
				'Kubernetes',
				'Helm',
				'CI/CD',
				'Jenkins',
				'Maven',
				'Gradle',
				'Ansible',
				'Terraform',
				'AWS CloudFormation',
				'Prometheus',
				'Grafana',
				'Microsoft SQL Server',
				'SSMS',
				'Database Administration',
				'Modular Containerization',
				'Render',
				'Reproducibility',
				'End-to-End ML Deployment',
				'Git',
				'GitHub',
				'Bitbucket',
				'Linux Administration',
				'Linux Shell Scripting',
				'Tavily API',
				'OpenRouter',
				'LM-Studio',
				'OpenAI API',
				'Gemini AI'
			],
			icon: (
				<svg className="w-4 h-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
					<path d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
				</svg>
			),
		},
	];

	return (
		<div className="w-full pt-4">
			<div className="space-y-4 max-w-sm mx-auto text-center">
				<div className="space-y-4">
					{skills.map((skillGroup) => (
						<div key={skillGroup.category}>
							<h3 className="font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted mb-2.5 flex items-center justify-center space-x-2">
								{skillGroup.icon}
								<span>{skillGroup.category}</span>
							</h3>
							<div className="flex flex-wrap justify-center gap-1.5">
								{skillGroup.items.map((skill) => (
									<span
										key={skill}
										className="px-2.5 py-1 text-xs bg-bg text-fg rounded-full border border-border"
									>
										{skill}
									</span>
								))}
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default SkillsSection;
