const ProjectsSection = () => {
    const projects = [
        {
            title: 'Intelligent Research Assistant - GenAI Agentic Workflow',
            url: 'https://github.com/rishabhpatel9/Intelligent-Research-Assistant',
            liveDemoUrl: 'https://irademo.rish.click/',
            ctaVariant: 'lime' as const,
            highlights: [
                'Engineered a multi-agent swarm architecture to automate end-to-end research workflows, transforming simple queries into comprehensive, publication-ready reports.',
                'Developed specialized agents (Orchestrator, Scout, Reader, Critic, Synthesizer) for autonomous task decomposition, multi-source searching, deep web scraping, and recursive fact checking (ReAct loop).',
                'Integrated "Human in the Loop" planning with an interactive research plan editor and real-time "Thinking Log" for transparent agent reasoning and user intervention.',
                'Prioritized data privacy by running local LLMs with tiered fallback models, and optimized reliability with a caching layer and "self-healing" JSON parsing.',
                'Built as a full-stack Progressive Web App (PWA) safeguarded with CAPTCHA for rapid, portable deployment.',
            ],
            techStack: [
                { label: 'Orchestration', value: 'LangGraph, LangChain' },
                { label: 'Search & Scraping', value: 'Tavily, DuckDuckGo, Wikipedia, ArXiv, BeautifulSoup4' },
                { label: 'Local LLMs', value: 'LM Studio (Qwen3.5 9B / 2B / 0.8B)' },
                { label: 'Backend', value: 'FastAPI, Pydantic' },
                { label: 'Frontend', value: 'Gradio' },
                { label: 'Database & Parsing', value: 'SQLite, json-repair' },
                { label: 'Containerization & Packaging', value: 'Docker, UV' },
            ]
        },
        {
            title: 'CCTV Threat Detection - Real-Time Computer Vision Pipeline',
            url: 'https://github.com/rishabhpatel9/CCTV-Threat-Detection',
            liveDemoUrl: 'https://cctvdemo.rish.click/',
            ctaVariant: 'lime' as const,
            highlights: [
                'Built an end-to-end computer vision pipeline to analyze live CCTV video feeds, automatically detecting security threats like weapons and violence to enable rapid incident response.',
                'Trained and integrated a multi-model architecture to handle both object detection and action recognition.',
                'Engineered a custom rule-based fusion layer to combine simultaneous multi-model inferences into a unified threat score.',
                'Deployed as a full-stack application supporting both live stream and video upload workflows.',
            ],
            techStack: [
                { label: 'Models & CV', value: 'YOLOv8, SlowFast, I3D ResNet-50' },
                { label: 'Backend', value: 'FastAPI' },
                { label: 'Frontend', value: 'Streamlit' },
                { label: 'Containerization', value: 'Docker' },
            ]
        },
        {
            title: 'Healthcare Triage Assistant - End-to-End ML Deployment',
            url: 'https://github.com/rishabhpatel9/Healthcare-Triage-Assistant',
            // liveDemoUrl: 'https://healthcare-triage-assistant.onrender.com/',
            liveDemoUrl: 'https://htademo.rish.click/',
            ctaVariant: 'lime' as const,
            highlights: [
                'Built an application for non-clinical hospital staff to predict patient triage levels from vitals, enabling better prioritization.',
                'Trained a classification model on the Synthetic Medical Triage Priority Dataset (Kaggle) and evaluated feature relationships.',
                'Integrated a GenAI layer for concise explanations of predictions, with prompt engineering focused on token efficiency.',
                'Deployed as a full-stack containerized web application.',
            ],
            techStack: [
                { label: 'ML & Data', value: 'scikit-learn, pandas, seaborn, joblib' },
                { label: 'GenAI API', value: 'OpenRouter' },
                { label: 'Backend', value: 'FastAPI' },
                { label: 'Frontend', value: 'Streamlit' },
                { label: 'Containerization', value: 'Docker' },
                { label: 'Deployment', value: 'Render' },
            ]
        },
        {
            title: 'Detecting and Mitigating Algorithmic Bias in Face Recognition Algorithms: A Research Study',
            url: 'https://github.com/rishabhpatel9/Bias-Mitigation-FaceRecog',
            highlights: [
                'Research Aim: Investigated techniques to detect and mitigate algorithmic bias in facial recognition by designing a gender classification model as a case study.',
                'Methodology: Designed and trained convolutional neural networks (CNNs) on multiple publicly available facial datasets, alongside an extensive literature review on bias origins and fairness challenges.',
                'Bias Mitigation: Applied reweighing and adversarial de-biasing techniques, quantitatively evaluating bias reduction using disparate impact, statistical parity difference, equal opportunity difference, and average odds difference.',
                'Results & Contributions: Achieved a significant decrease in bias (e.g., disparate impact reduced from ~1.034 to ~1.000) while preserving high model accuracy, addressing ethical, legal, and social implications.',
            ],
            techStack: [
                { label: 'Modeling', value: 'CNNs' },
                { label: 'Fairness Toolkit', value: 'AI Fairness 360 (AIF360)' },
            ]
        },
        {
            title: 'Automated Driving Robot Car Simulation using Unity',
            url: '',
            highlights: [
                'Programmed a simulated car to drive automatically on a path with turns, blockades, slopes, and angular surfaces using sensors to detect obstacles and auto-regulate speed.',
            ],
            techStack: [
                { label: 'Language', value: 'C#' },
                { label: 'Engine', value: 'Unity' },
            ]
        },
        {
            title: 'COVID-19 Simulation using Netlogo',
            url: '',
            highlights: [
                'Created a simulation modeling how the virus spreads, the effects of vaccination and antibodies, and the effectiveness of preventative measures like lockdown, self-isolation, and vaccination.',
            ],
            techStack: [
                { label: 'Simulation Platform', value: 'NetLogo' },
            ]
        },
        {
            title: 'Controlling Operating System and Applications using Hand Motion Gestures',
            url: 'https://github.com/rishabhpatel9/Gesture-Control',
            demoVideoUrl: 'https://youtu.be/5vxY9YvVFOA',
            ctaVariant: 'lime' as const,
            highlights: [
                'Created a webcam-based system that controls applications and the OS using motion gestures powered by a gesture recognition model trained with supervised machine learning.',
                'Supports application-dependent gesture mapping with customizable user profiles for executing different commands.',
            ],
            techStack: [
                { label: 'Language', value: 'Python' },
                { label: 'Computer Vision', value: 'OpenCV' },
                { label: 'Automation', value: 'PyAutoGUI' },
                { label: 'Environment', value: 'Linux' },
            ]
        }
    ];

    const getCtaClasses = (variant?: 'lime' | 'ink') => {
        if (variant === 'ink') {
            return 'inline-flex items-center px-3.5 py-1.5 text-xs font-semibold text-ink-btn-fg bg-ink-btn rounded-full hover:bg-ink-btn-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors max-w-max';
        }
        return 'inline-flex items-center px-3.5 py-1.5 text-xs font-semibold text-highlight-fg bg-highlight rounded-full hover:bg-highlight-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-fg/40 transition-colors max-w-max';
    };

    return (
        <div className="py-8 bg-transparent px-6">
            <div className="space-y-5 max-w-2xl mx-auto">
                <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-accent text-center md:text-left mb-1">01</p>
                    <h2 className="text-lg font-semibold tracking-tight text-fg text-center md:text-left">Projects</h2>
                    <div className="h-px w-full bg-border mt-2" />
                </div>

                <div className="flex flex-col">
                    {projects.map((project, idx) => (
                        <div key={idx} className="group relative pl-5 border-l border-border pb-7 last:pb-0">
                            <div className="absolute -left-[5px] top-[9px] h-2.5 w-2.5 rounded-full bg-border group-hover:bg-accent transition-colors" />
                            <div className="space-y-2">
                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                                    <h3 className="text-md font-semibold text-fg leading-snug">
                                        {project.url ? (
                                            <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline underline-offset-4">
                                                {project.title}
                                            </a>
                                        ) : (
                                            project.title
                                        )}
                                    </h3>
                                    <div className="flex items-center gap-2 shrink-0">
                                        {project.liveDemoUrl && (
                                            <a
                                                href={project.liveDemoUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`Try Live Demo: ${project.title}`}
                                                className={getCtaClasses(project.ctaVariant)}
                                            >
                                                Try Live Demo
                                                <svg className="w-3 h-3 ml-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 5h12m0 0L9 1m4 4L9 9" />
                                                </svg>
                                            </a>
                                        )}
                                        {project.demoVideoUrl && (
                                            <a
                                                href={project.demoVideoUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`See Demo Video: ${project.title}`}
                                                className={getCtaClasses(project.ctaVariant)}
                                            >
                                                See Demo Video
                                                <svg className="w-3 h-3 ml-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 12 6-12 6V1Z" />
                                                </svg>
                                            </a>
                                        )}
                                    </div>
                                </div>
                                <ul className="text-sm text-fg-muted leading-relaxed list-disc pl-4 space-y-1">
                                    {project.highlights.map((highlight, hIdx) => (
                                        <li key={hIdx}>
                                            {highlight.includes(': ') ? (
                                                <>
                                                    <strong className="text-fg font-medium">{highlight.split(': ')[0]}:</strong>
                                                    {' ' + highlight.split(': ').slice(1).join(': ')}
                                                </>
                                            ) : (
                                                highlight
                                            )}
                                        </li>
                                    ))}
                                </ul>
                                {project.techStack && project.techStack.length > 0 && (
                                    <div className="flex flex-wrap gap-1.5 pt-1">
                                        {project.techStack.map((tech, tIdx) => (
                                            <span
                                                key={tIdx}
                                                className="px-2.5 py-1 text-xs bg-bg text-fg-muted rounded-full border border-border"
                                            >
                                                <span className="font-medium text-fg">{tech.label}:</span> {tech.value}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProjectsSection;
